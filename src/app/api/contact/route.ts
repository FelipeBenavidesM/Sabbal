// ============================================================
// SABBAL Limitada - Contact Form API Route
// POST /api/contact
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email";
import type { ContactFormData } from "@/types";

// Simple rate limiting using in-memory store
// For production, use Redis/Upstash
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_MAX = 3; // max submissions
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour in ms

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now - entry.timestamp > RATE_LIMIT_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count++;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Demasiadas solicitudes. Intente de nuevo más tarde." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, phone, subject, message, service } =
      body as ContactFormData;

    // Validation
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Por favor complete todos los campos requeridos." },
        { status: 400 }
      );
    }

    if (name.length > 100 || email.length > 200 || message.length > 2000) {
      return NextResponse.json(
        { error: "Datos fuera de rango permitido." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "El correo electrónico no es válido." },
        { status: 400 }
      );
    }

    // Honeypot check (optional - add a hidden field named "website" in the form)
    if (body.website) {
      return NextResponse.json({ success: true }); // Silent reject for bots
    }

    const result = await sendContactEmail({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim(),
      subject: subject.trim(),
      message: message.trim(),
      service: service?.trim(),
    });

    if (!result.success) {
      return NextResponse.json(
        {
          error:
            "No se pudo enviar el mensaje. Por favor contáctenos directamente a contacto@sabbal.cl",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Su mensaje fue enviado exitosamente. Le contactaremos en menos de 24 horas hábiles.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}
