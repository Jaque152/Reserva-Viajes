"use client";

import { useLocale } from 'next-intl';
import { useState, Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Check, Loader2, User, MapPin, CreditCard, ShieldCheck, Lock } from "lucide-react";
import { T } from "@/components/T";

function CheckoutContent() {
  const router = useRouter();
  const { cart, clearCart } = useCart();
  const finalTotal = cart.total;
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [contactInfo, setContactInfo] = useState({ firstName: "", lastName: "", email: "", phone: "" });

  const [billingInfo, setBillingInfo] = useState({ pais: "", direccion: "", localidad: "", estado: "", codigo_postal: "" });
  const [addNotes, setAddNotes] = useState(false);
  const [orderNotes, setOrderNotes] = useState("");
  const [cardInfo, setCardInfo] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const locale = useLocale();

  useEffect(() => {
    const savedData = sessionStorage.getItem("rutae_temp_contact");
    if (savedData) {
      const { nombre, email, folio } = JSON.parse(savedData);
      setContactInfo(prev => ({ ...prev, firstName: nombre, email: email }));
      setOrderNotes(`Folio: ${folio}`);
      setAddNotes(true);
      sessionStorage.removeItem("rutae_temp_contact");
    }
  }, []);

  const formatPrice = (price: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(price);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locale,
          brand: 'reserva_viajes',
          contactInfo,
          billingInfo,
          orderNotes: addNotes ? orderNotes : null,
          cart,
          cardInfo,
          formattedTotal: formatPrice(finalTotal)
        })
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || "Error procesando el pago");
      setShowSuccess(true);
      clearCart();
    } catch (error: unknown) {
      alert(`Error: ${error instanceof Error ? error.message : "Error desconocido"}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const isFormValid = contactInfo.firstName && contactInfo.email && contactInfo.phone && billingInfo.pais && billingInfo.direccion && billingInfo.localidad && billingInfo.codigo_postal && cardInfo.number.length >= 15 && cardInfo.name && cardInfo.expiry.length === 5 && cardInfo.cvv.length >= 3 && cart.items.length > 0;

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length > 2) val = `${val.slice(0, 2)}/${val.slice(2)}`;
    setCardInfo({ ...cardInfo, expiry: val });
  };

  const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-sm md:text-base text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all";
  const labelClass = "text-xs font-semibold text-foreground/80 mb-2 block";

  if (showSuccess) {
    return (
      <main className="flex-1 pt-36 pb-24 flex items-center justify-center px-6 relative z-10">
        <div className="max-w-xl w-full text-center bg-card border border-border rounded-3xl p-10 md:p-14 shadow-lg">
          <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-4 text-foreground"><T>¡Tu viaje está confirmado!</T></h1>
          <p className="text-muted-foreground mb-10 text-base leading-relaxed">
            <T>Procesamos tu pago de forma segura mediante Etomin. En breve recibirás en tu correo tu itinerario completo y puntos de encuentro.</T>
          </p>
          <Link
            href={`/${locale}/`}
            className="inline-flex items-center justify-center w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-colors shadow-md"
          >
            <T>Regresar al inicio</T>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 pt-32 pb-24 relative z-10">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-4">
            <Lock className="w-3.5 h-3.5 text-primary" />
            <T>Confirmación final</T>
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
            <T>Completa tu reservación</T>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">

            <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center">
                  <User className="w-4 h-4" />
                </span>
                <T>Información del titular</T>
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><label className={labelClass}><T>Nombre</T></label><input value={contactInfo.firstName} onChange={(e)=>setContactInfo({...contactInfo, firstName:e.target.value})} required className={inputClass} /></div>
                <div><label className={labelClass}><T>Apellidos</T></label><input value={contactInfo.lastName} onChange={(e)=>setContactInfo({...contactInfo, lastName:e.target.value})} className={inputClass} /></div>
                <div><label className={labelClass}><T>Correo electrónico</T></label><input type="email" value={contactInfo.email} onChange={(e)=>setContactInfo({...contactInfo, email:e.target.value})} required className={inputClass} /></div>
                <div><label className={labelClass}><T>Teléfono</T></label><input type="tel" value={contactInfo.phone} onChange={(e)=>setContactInfo({...contactInfo, phone:e.target.value})} required className={inputClass} /></div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </span>
                <T>Datos de facturación</T>
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2"><label className={labelClass}><T>País / Región</T></label><input required value={billingInfo.pais} onChange={(e)=>setBillingInfo({...billingInfo, pais:e.target.value})} className={inputClass} /></div>
                <div className="sm:col-span-2"><label className={labelClass}><T>Dirección completa</T></label><input required value={billingInfo.direccion} onChange={(e)=>setBillingInfo({...billingInfo, direccion:e.target.value})} className={inputClass} /></div>
                <div><label className={labelClass}><T>Ciudad</T></label><input required value={billingInfo.localidad} onChange={(e)=>setBillingInfo({...billingInfo, localidad:e.target.value})} className={inputClass} /></div>
                <div><label className={labelClass}><T>Estado</T></label><input required value={billingInfo.estado} onChange={(e)=>setBillingInfo({...billingInfo, estado:e.target.value})} className={inputClass} /></div>
                <div><label className={labelClass}><T>Código postal</T></label><input required value={billingInfo.codigo_postal} onChange={(e)=>setBillingInfo({...billingInfo, codigo_postal:e.target.value})} className={inputClass} /></div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <label className="flex items-center gap-3 cursor-pointer text-foreground/80 text-sm font-medium">
                  <input type="checkbox" checked={addNotes} onChange={(e)=>setAddNotes(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
                  <T>Añadir notas de viaje o alergias alimentarias (opcional)</T>
                </label>
                {addNotes && (
                  <textarea
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className={`${inputClass} mt-4 min-h-[90px] resize-none`}
                    placeholder="Indícanos alergias, restricciones o requerimientos especiales..."
                  />
                )}
              </div>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-border">
                <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-secondary text-primary flex items-center justify-center">
                    <CreditCard className="w-4 h-4" />
                  </span>
                  <T>Método de pago</T>
                </h2>
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-medium text-muted-foreground">Powered by</span>
                  <img src="/etomin_logo.svg" alt="Etomin" className="h-5 object-contain opacity-80" />
                </div>
              </div>

              <div className="grid gap-5">
                <div><label className={labelClass}><T>Número de tarjeta</T></label><input required maxLength={19} value={cardInfo.number} onChange={(e)=>setCardInfo({...cardInfo, number: e.target.value.replace(/\D/g, '')})} className={`${inputClass} font-mono tracking-wider`} placeholder="0000 0000 0000 0000" /></div>
                <div><label className={labelClass}><T>Nombre del titular</T></label><input required value={cardInfo.name} onChange={(e)=>setCardInfo({...cardInfo, name: e.target.value.toUpperCase()})} className={inputClass} placeholder="NOMBRE APELLIDO" /></div>
                <div className="grid grid-cols-2 gap-5">
                  <div><label className={labelClass}><T>Vencimiento</T></label><input required maxLength={5} value={cardInfo.expiry} onChange={handleExpiryChange} placeholder="MM/AA" className={`${inputClass} font-mono tracking-wider text-center`} /></div>
                  <div><label className={labelClass}><T>CVV</T></label><input type="password" required maxLength={4} value={cardInfo.cvv} onChange={(e)=>setCardInfo({...cardInfo, cvv: e.target.value.replace(/\D/g, '')})} className={`${inputClass} font-mono tracking-wider text-center`} placeholder="123" /></div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <T>Tu transacción está cifrada de extremo a extremo y respaldada por Etomin.</T>
                  </p>
                </div>
                <img src="/etomin_secbadge.svg" alt="Etomin Secure Payment" className="h-9 object-contain opacity-80" />
              </div>
            </div>

          </div>

          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
            <div className="bg-card border border-border rounded-3xl p-7 shadow-md">
              <h2 className="text-xl font-display font-bold text-foreground mb-5 pb-4 border-b border-border">
                <T>Detalle de tu reserva</T>
              </h2>
              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                {cart.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm items-start gap-4">
                    <div>
                      <p className="font-medium text-foreground"><T>{item.experience.title}</T></p>
                      <span className="text-xs text-muted-foreground">{item.people} <T>viajeros</T></span>
                    </div>
                    <span className="font-semibold text-foreground whitespace-nowrap">{formatPrice(item.totalPrice)}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6">
                <span className="text-xs font-medium text-muted-foreground block mb-1"><T>Total a pagar (IVA incluido)</T></span>
                <div className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight">{formatPrice(finalTotal)}</div>
              </div>
              <button
                type="submit"
                disabled={!isFormValid || isProcessing}
                className="w-full py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
              >
                {isProcessing ? <Loader2 className="animate-spin w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                {isProcessing ? <T>Procesando pago...</T> : <T>Confirmar y pagar</T>}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center pt-32"><Loader2 className="animate-spin w-10 h-10 text-primary" /></div>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </div>
  );
}
