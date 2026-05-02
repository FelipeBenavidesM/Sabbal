// ============================================================
// SABBAL Limitada - Email Service
// Uses Resend for reliable transactional emails
// Alternative: swap for Nodemailer (SMTP) if preferred
// ============================================================

import type { ContactFormData } from "@/types";

interface SendEmailResult {
  success: boolean;
  error?: string;
}

export async function sendContactEmail(
  data: ContactFormData
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || "contacto@sabbal.cl";
  const from = process.env.CONTACT_FROM_EMAIL || "noreply@sabbal.cl";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured");
    return { success: false, error: "Email service not configured" };
  }

  const serviceLabel = data.service ? `\nServicio: ${data.service}` : "";
  const phoneLabel = data.phone ? `\nTeléfono: ${data.phone}` : "";

  const htmlBody = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <style>
        body { font-family: 'Inter', Arial, sans-serif; background: #f2f3ff; margin: 0; padding: 0; }
        .wrapper { max-width: 600px; margin: 32px auto; background: #ffffff; border-radius: 12px; overflow: hidden; }
        .header { background: #131b2e; padding: 32px 40px; }
        .header h1 { color: #ffffff; font-size: 22px; margin: 0; letter-spacing: -0.5px; }
        .header p { color: #7c839b; margin: 6px 0 0; font-size: 13px; }
        .body { padding: 40px; }
        .field { margin-bottom: 24px; }
        .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #76777d; margin-bottom: 6px; }
        .field p { font-size: 16px; color: #131b2e; margin: 0; line-height: 1.6; }
        .tag { display: inline-block; background: #fdc74f; color: #261900; padding: 4px 12px; border-radius: 99px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
        .footer { background: #f2f3ff; padding: 20px 40px; }
        .footer p { color: #76777d; font-size: 12px; margin: 0; }
        .divider { height: 1px; background: #eaedff; margin: 24px 0; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>SABBAL Limitada</h1>
          <p>Nueva consulta recibida desde el sitio web</p>
        </div>
        <div class="body">
          <div class="field">
            <label>Asunto</label>
            <span class="tag">${data.subject}</span>
          </div>
          <div class="divider"></div>
          <div class="field">
            <label>Nombre</label>
            <p>${data.name}</p>
          </div>
          <div class="field">
            <label>Correo Electrónico</label>
            <p><a href="mailto:${data.email}" style="color:#b48608;">${data.email}</a></p>
          </div>
          ${
            data.phone
              ? `<div class="field">
            <label>Teléfono</label>
            <p>${data.phone}</p>
          </div>`
              : ""
          }
          ${
            data.service
              ? `<div class="field">
            <label>Servicio de Interés</label>
            <p>${data.service}</p>
          </div>`
              : ""
          }
          <div class="divider"></div>
          <div class="field">
            <label>Mensaje</label>
            <p>${data.message.replace(/\n/g, "<br/>")}</p>
          </div>
        </div>
        <div class="footer">
          <p>Mensaje enviado desde sabbal.cl — ${new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" })}</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const textBody = `
Nueva consulta desde sabbal.cl

Nombre: ${data.name}
Email: ${data.email}${phoneLabel}${serviceLabel}
Asunto: ${data.subject}

Mensaje:
${data.message}

---
Enviado: ${new Date().toLocaleString("es-CL", { timeZone: "America/Santiago" })}
  `.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `SABBAL Web <${from}>`,
        to: [recipient],
        reply_to: data.email,
        subject: `[SABBAL] ${data.subject} — ${data.name}`,
        html: htmlBody,
        text: textBody,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Resend API error:", errorData);
      return { success: false, error: "Error al enviar el correo" };
    }

    return { success: true };
  } catch (err) {
    console.error("Email send error:", err);
    return { success: false, error: "Error de conexión con el servicio de email" };
  }
}
