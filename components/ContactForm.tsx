"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      // Reemplaza esta URL por tu endpoint real (API route, CRM, etc.)
      await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative bg-navy-light/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl self-start overflow-hidden">
      {/* Decorative inner glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
      
      <h2 className="text-white text-xl font-bold mb-6 leading-snug">
        No dejes tus finanzas al azar
        <br />
        <span className="text-accent">Solicita tu asesoría ahora</span>
      </h2>

      {sent ? (
        <div className="bg-accent/10 border border-accent/20 rounded-xl p-6 text-center">
          <p className="text-accent font-semibold text-lg mb-2">
            ¡Mensaje Enviado!
          </p>
          <p className="text-slate-300 text-sm">
            Gracias. Nos pondremos en contacto contigo a la brevedad.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field label="Nombre/Empresa" name="empresa" placeholder="Tu nombre o empresa" />
          <Field label="RUC" name="ruc" placeholder="Número de RUC (Opcional)" />
          <Field
            label="Correo Electrónico"
            name="correo"
            type="email"
            required
            placeholder="correo@ejemplo.com"
          />
          <Field
            label="Teléfono / WhatsApp"
            name="telefono"
            required
            placeholder="+51 999 999 999"
          />
          <Field
            label="Servicio o Consulta"
            name="servicio"
            placeholder="¿En qué podemos ayudarte?"
          />

          <button
            type="submit"
            disabled={submitting}
            className="mt-3 bg-accent hover:bg-teal-600 text-white font-bold tracking-wide py-3 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "ENVIANDO..." : "ENVIAR AHORA"}
          </button>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder: string;
}) {
  return (
    <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider flex flex-col gap-1.5">
      <span>
        {label} {required && <span className="text-red-400">*</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg bg-slate-950/40 border border-slate-700/50 px-4 py-2.5 text-white placeholder:text-slate-500 outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-all duration-200 text-sm"
      />
    </label>
  );
}
