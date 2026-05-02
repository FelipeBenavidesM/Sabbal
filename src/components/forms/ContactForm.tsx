"use client";

import { useState } from "react";
import type { ContactFormData, ContactFormState } from "@/types";

interface ContactFormProps {
  defaultService?: string;
  serviceOptions?: string[];
  showPhone?: boolean;
  compact?: boolean;
}

const defaultServices = [
  "Derecho Laboral",
  "Derecho de Familia / Divorcio",
  "Gestión Patrimonial / Posesión Efectiva",
  "Inmobiliario / Terrenos",
  "Otro trámite",
];

export function ContactForm({
  defaultService = "",
  serviceOptions = defaultServices,
  showPhone = true,
  compact = false,
}: ContactFormProps) {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: defaultService || serviceOptions[0],
    message: "",
    service: defaultService || serviceOptions[0],
  });
  const [state, setState] = useState<ContactFormState>({ status: "idle" });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "subject") setForm((prev) => ({ ...prev, service: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ status: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setState({ status: "success", message: data.message });
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: serviceOptions[0],
          message: "",
          service: serviceOptions[0],
        });
      } else {
        setState({ status: "error", message: data.error });
      }
    } catch {
      setState({
        status: "error",
        message: "Error de conexión. Por favor intente de nuevo.",
      });
    }
  };

  const inputClass =
    "w-full bg-surface-container-low border border-outline-variant/30 rounded-lg px-4 py-3.5 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-[#b48608] focus:border-transparent transition-all placeholder:text-on-surface-variant/50";

  const labelClass =
    "block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot - hidden from real users */}
      <input type="text" name="website" className="hidden" tabIndex={-1} />

      <div className={`grid gap-5 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"}`}>
        <div>
          <label className={labelClass}>Nombre Completo *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Ej: Juan Pérez"
            className={inputClass}
            maxLength={100}
          />
        </div>
        <div>
          <label className={labelClass}>Correo Electrónico *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="correo@ejemplo.com"
            className={inputClass}
            maxLength={200}
          />
        </div>
      </div>

      {showPhone && (
        <div>
          <label className={labelClass}>Teléfono</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+56 9 1234 5678"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label className={labelClass}>Servicio de Interés *</label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          className={inputClass}
        >
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Mensaje / Descripción del caso *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={compact ? 4 : 5}
          placeholder="Describa brevemente su situación..."
          className={inputClass}
          maxLength={2000}
        />
        <p className="text-xs text-on-surface-variant/50 mt-1 text-right">
          {form.message.length}/2000
        </p>
      </div>

      {/* Status messages */}
      {state.status === "success" && (
        <div className="flex items-start gap-3 bg-green-50 border border-green-200 rounded-lg p-4">
          <span className="material-symbols-outlined text-green-600 text-xl shrink-0 mt-0.5">
            check_circle
          </span>
          <p className="text-green-800 text-sm font-medium">{state.message}</p>
        </div>
      )}

      {state.status === "error" && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-4">
          <span className="material-symbols-outlined text-red-600 text-xl shrink-0 mt-0.5">
            error
          </span>
          <p className="text-red-800 text-sm font-medium">{state.message}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "loading"}
        className="w-full bg-[#7a5900] hover:bg-[#715300] disabled:bg-[#7a5900]/50 text-white font-headline font-bold py-4 rounded-lg uppercase tracking-wider text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
      >
        {state.status === "loading" ? (
          <>
            <span className="animate-spin material-symbols-outlined text-lg">
              progress_activity
            </span>
            Enviando...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-lg">send</span>
            Enviar Solicitud
          </>
        )}
      </button>
    </form>
  );
}
