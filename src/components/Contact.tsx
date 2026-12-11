"use client";
import { T } from "@/components/T";
import { useState } from "react";
import { ArrowRight, Loader2, Check, AlertCircle, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLocale } from 'next-intl';

export function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const locale = useLocale();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      try {
        const { error: dbError } = await supabase.from("contact_messages_rutae").insert([
          {
            brand: "reserva_viajes",
            full_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          }
        ]);
        if (dbError) console.error("BD Error:", dbError.message);
      } catch (e) { console.error("Fallo BD."); }

      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CONTACT",
          locale,
          brand: "reserva_viajes",
          customerName: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        })
      });

      if (!res.ok) throw new Error("Fallo en la API de correos");

      setSubmitStatus('success');
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch (err: unknown) {
      setErrorMessage(locale === 'en' ? `Error: Could not send message.` : `Error: No se pudo enviar tu mensaje.`);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles = "w-full bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";

  return (
    <section id="contacto" className="relative bg-background py-20 md:py-28">
      <div className="max-w-screen-lg mx-auto px-6 lg:px-8">

        <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
          {/* Cabecera Turquesa */}
          <div className="bg-gradient-to-r from-primary to-teal-700 p-8 md:p-12 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <T>Atención personalizada</T>
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
                <T>¿Tienes dudas sobre alguna ruta?</T>
              </h2>
              <p className="text-white/85 text-sm md:text-base max-w-xl">
                <T>Escríbenos y te responderemos en menos de 24 horas con opciones y disponibilidad.</T>
              </p>
            </div>
            <a
              href="mailto:cuentanos@reservaviajes.com.mx"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold shrink-0 transition-colors"
            >
              <Mail className="w-4 h-4" />
              cuentanos@reservaviajes.com.mx
            </a>
          </div>

          {/* Formulario */}
          <div className="p-8 md:p-12">
            {submitStatus === 'success' ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-5">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                  <T>¡Mensaje enviado!</T>
                </h3>
                <p className="text-muted-foreground mb-7 text-base">
                  <T>El equipo de Reserva Viajes recibió tu mensaje y te contactará muy pronto.</T>
                </p>
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="px-6 py-3 rounded-xl bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground text-xs font-semibold transition-colors"
                >
                  <T>Enviar otro mensaje</T>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {submitStatus === 'error' && (
                  <div className="text-red-700 flex gap-3 items-center bg-red-50 p-4 rounded-xl border border-red-200 text-sm font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {errorMessage}
                  </div>
                )}

                <div className="grid md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-2">
                      <T>Nombre completo</T>
                    </label>
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputStyles}
                      placeholder={locale === 'en' ? 'Your name' : 'Tu nombre'}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-2">
                      <T>Correo electrónico</T>
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={inputStyles}
                      placeholder="correo@ejemplo.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground/80 mb-2">
                      <T>Teléfono</T>
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={inputStyles}
                      placeholder="+52 55 0000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground/80 mb-2">
                    <T>Tu mensaje</T>
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className={`${inputStyles} resize-none`}
                    placeholder={locale === 'en' ? 'Tell us about your trip...' : 'Cuéntanos qué destino o experiencia buscas...'}
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 shadow-md"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <T>Enviar consulta</T>}
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
