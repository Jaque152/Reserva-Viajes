"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { useCart } from "@/context/CartContext";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function PagoFolioPage() {
  const router = useRouter();
  const locale = useLocale();
  const { addToCart } = useCart();

  const [monto, setMonto] = useState("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [folio, setFolio] = useState("");
  const [fecha, setFecha] = useState("");

  const handleMontoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, '');
    setMonto(val);
  };

  const isFormValid = parseFloat(monto) > 0 && nombre.trim().length > 0 && email.includes("@") && folio.trim().length > 0 && fecha !== "";

  const handleConfirmarReserva = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    const montoNumerico = parseFloat(monto);
    const customExperienceItem = {
      activityId: 0,
      experience: {
        id: 0,
        title: "Viaje a la Medida Reserva Viajes",
        slug: "viaje-a-la-medida",
        plan_type: "Folio Personalizado",
        destination: "Múltiples Destinos",
        price: montoNumerico,
        currency: "MXN",
        tax_included: true,
        description: `Liquidación de folio: ${folio}`,
        suggested_route: [],
        included: ["Itinerario a la medida", "Coordinación personalizada", "Experiencias confirmadas"],
        logistics: {},
        category_id: 0,
        images: ["https://images.unsplash.com/photo-1653611540493-b3a896319fbf?q=80&w=1000&auto=format&fit=crop"]
      },
      date: fecha,
      people: 1,
      pricePerPerson: montoNumerico,
      totalPrice: montoNumerico
    };

    addToCart(customExperienceItem);
    sessionStorage.setItem("rutae_temp_contact", JSON.stringify({ nombre, email, folio }));
    router.push(`/${locale}/carrito`);
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";
  const labelClass = "block text-xs font-semibold text-foreground/80 mb-2";

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative z-10 flex items-center justify-center">
        <div className="max-w-screen-md mx-auto px-6 w-full">

          <div className="mb-10 text-center">
            <span className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" /> <T>Pago por folio</T>
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-3">
              <T>Liquida tu cotización</T>
            </h1>
            <p className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
              <T>Captura el monto acordado y el número de folio para sumarlo al carrito y completar tu pago en línea.</T>
            </p>
          </div>

          <div className="bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-md">
            <form onSubmit={handleConfirmarReserva} className="space-y-8">

              <div className="bg-secondary/35 border border-border rounded-2xl p-6">
                <label className="block text-xs font-semibold text-primary mb-2">
                  <T>Importe total (MXN)</T>
                </label>
                <div className="flex items-center gap-3">
                  <span className="text-3xl md:text-4xl font-display font-bold text-muted-foreground">$</span>
                  <input
                    type="text"
                    value={monto}
                    onChange={handleMontoChange}
                    placeholder="0.00"
                    required
                    className="bg-transparent text-4xl md:text-5xl font-display font-bold text-foreground focus:outline-none w-full placeholder:text-muted-foreground/30"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}><T>Nombre completo</T></label>
                  <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required placeholder="Tu nombre" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}><T>Correo electrónico</T></label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="correo@ejemplo.com" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}><T>Folio de cotización</T></label>
                  <input type="text" value={folio} onChange={(e) => setFolio(e.target.value.toUpperCase())} required placeholder="RV-001" className={`${inputClass} uppercase tracking-wider`} />
                </div>
                <div>
                  <label className={labelClass}><T>Fecha de inicio</T></label>
                  <input type="date" value={fecha} min={minDateStr} onChange={(e) => setFecha(e.target.value)} required style={{ colorScheme: 'light' }} className={`${inputClass} cursor-pointer`} />
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 shadow-md"
                >
                  <T>Agregar al carrito</T>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </form>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
