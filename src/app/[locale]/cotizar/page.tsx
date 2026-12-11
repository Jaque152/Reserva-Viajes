"use client";
import { useLocale } from 'next-intl';
import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";
import { Loader2, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { supabase } from '@/lib/supabase';

const BUDGET_OPTIONS = ["Menos de $10,000 MXN", "$10,000 - $25,000 MXN", "$25,000 - $50,000 MXN", "$50,000 - $100,000 MXN", "Más de $100,000 MXN"];

function TranslatedOption({ value }: { value: string }) {
  const translatedText = useT(value);
  return <option value={value} className="bg-card text-foreground">{translatedText}</option>;
}

export default function CotizarPage() {
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({ destination: "", startDate: "", travelers: 2, budget: "", requirements: "", firstName: "", lastName: "", email: "", phone: "" });

  const phDestination = useT("Ej: Oaxaca, Baja California, Riviera Maya...");
  const phRequirements = useT("Platícanos qué tipo de sabores, actividades o ritmo buscas...");
  const phSelectRange = useT("Elige un rango...");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.destination || !formData.startDate || !formData.email || !formData.firstName || !formData.phone) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const customer_name = `${formData.firstName} ${formData.lastName}`.trim();
      try {
        await supabase.from('custom_quotes_rutae').insert([{
          brand: 'reserva_viajes',
          customer_name,
          customer_email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          start_date: formData.startDate,
          pax_qty: formData.travelers,
          budget: formData.budget,
          special_requests: formData.requirements,
          status: 'pending'
        }]);
      } catch(e) {}

      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'QUOTE',
          locale,
          brand: 'reserva_viajes',
          email: formData.email,
          phone: formData.phone,
          customerName: customer_name,
          destination: formData.destination,
          budget: formData.budget,
          startDate: formData.startDate,
          travelers: formData.travelers,
          message: formData.requirements || "Solicitud de viaje a la medida en Reserva Viajes."
        }),
      });

      if (!res.ok) throw new Error("Fallo al enviar correo");
      setShowSuccess(true);
    } catch (error: unknown) {
      setErrorMessage(locale === 'en' ? `Error: Could not send request.` : `Error: No se pudo enviar la solicitud.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const minDateStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";
  const labelClass = "block text-xs font-semibold text-foreground/80 mb-2";

  if (showSuccess) {
    return (
      <div className="min-h-screen flex flex-col bg-background relative">
        <Header />
        <main className="flex-1 pt-36 pb-24 flex items-center justify-center px-6 relative z-10">
          <div className="max-w-xl w-full border border-border bg-card rounded-3xl p-10 md:p-14 text-center shadow-lg">
            <div className="w-14 h-14 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-7 h-7" />
            </div>
            <h1 className="text-4xl font-display font-bold mb-4 text-foreground"><T>¡Propuesta en camino!</T></h1>
            <p className="text-muted-foreground mb-10 text-base leading-relaxed">
              <T>Recibimos tu solicitud con éxito. Te responderemos en menos de 24 horas y enviamos copia a</T> <strong className="text-foreground font-semibold">{formData.email}</strong>.
            </p>
            <Link
              href={`/${locale}/`}
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm transition-colors shadow-md"
            >
              <T>Volver al inicio</T> <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />
      <main className="flex-1 pt-32 pb-24 relative z-10">
        <section className="max-w-screen-xl mx-auto px-6 lg:px-8 mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <T>Itinerarios a tu medida</T>
          </span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight mb-4">
            <T>Planea tu ruta privada</T>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            <T>Cuéntanos qué quieres conocer y nuestro equipo armará una cotización clara, pensada para tu grupo, en menos de 24 horas.</T>
          </p>
        </section>

        <section className="max-w-screen-xl mx-auto px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-sm">
              <h2 className="text-lg font-display font-bold text-foreground border-b border-border pb-4 mb-6">
                <T>1. Cuéntanos sobre el viaje</T>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2"><label className={labelClass}><T>¿Qué destino te interesa? *</T></label><input value={formData.destination} onChange={(e) => setFormData({ ...formData, destination: e.target.value })} placeholder={phDestination} required className={inputClass} /></div>
                <div><label className={labelClass}><T>Fecha estimada de salida *</T></label><input type="date" style={{ colorScheme: 'light' }} value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} min={minDateStr} required className={`${inputClass} cursor-pointer`} /></div>
                <div><label className={labelClass}><T>Número de viajeros</T></label><input type="number" value={formData.travelers || ''} onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) || 1 })} min={1} className={inputClass} placeholder="2" /></div>
                <div className="md:col-span-2"><label className={labelClass}><T>Rango de presupuesto</T></label><select value={formData.budget} onChange={(e) => setFormData({ ...formData, budget: e.target.value })} className={`${inputClass} cursor-pointer`}><option value="" disabled>{phSelectRange}</option>{BUDGET_OPTIONS.map((o) => <TranslatedOption key={o} value={o} />)}</select></div>
                <div className="md:col-span-2"><label className={labelClass}><T>Preferencias, alergias o notas adicionales</T></label><textarea value={formData.requirements} onChange={(e) => setFormData({ ...formData, requirements: e.target.value })} placeholder={phRequirements} rows={4} className={`${inputClass} resize-none`} /></div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-sm">
              <h2 className="text-lg font-display font-bold text-foreground border-b border-border pb-4 mb-6">
                <T>2. Datos de contacto</T>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div><label className={labelClass}><T>Nombre *</T></label><input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required className={inputClass} /></div>
                <div><label className={labelClass}><T>Apellidos</T></label><input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className={inputClass} /></div>
                <div><label className={labelClass}><T>Correo electrónico *</T></label><input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className={inputClass} /></div>
                <div><label className={labelClass}><T>Teléfono o WhatsApp *</T></label><input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className={inputClass} /></div>
              </div>
            </div>

            <div className="bg-secondary/45 border border-border rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-lg">
                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl mb-4 text-sm font-medium flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  <T>Te contactaremos en menos de 24 horas.</T>{" "}
                  <T>¿Ya cuentas con un folio asignado?</T>{" "}
                  <Link href={`/${locale}/pago-folio`} className="text-primary font-semibold hover:underline">
                    <T>Págalo aquí</T>
                  </Link>
                </p>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2.5 shadow-md shrink-0"
              >
                {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : <T>Solicitar cotización</T>}
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}
