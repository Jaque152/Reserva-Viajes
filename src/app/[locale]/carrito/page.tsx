"use client";
import { T } from "@/components/T";
import { useLocale } from 'next-intl';
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Trash2, Minus, Plus, Compass, ArrowRight, Calendar, MapPin } from "lucide-react";

export default function CarritoPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const locale = useLocale();

  const formatPrice = (price: number) => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);
  const formatDate = (dateStr: string) => new Date(dateStr + "T00:00:00").toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 pt-32 pb-24 relative z-10">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-border">
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <T>Tu selección de viaje</T>
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
                <T>Carrito de reservas</T>
              </h1>
              <p className="text-base text-muted-foreground">
                {cart.items.length} {cart.items.length === 1 ? <T>experiencia apartada</T> : <T>experiencias apartadas</T>}.
              </p>
            </div>
            {cart.items.length > 0 && (
              <button
                onClick={clearCart}
                className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors self-start md:self-auto"
              >
                <Trash2 className="w-4 h-4" /> <T>Limpiar selección</T>
              </button>
            )}
          </div>

          {cart.items.length === 0 ? (
            <div className="py-20 px-6 flex flex-col items-center justify-center border border-border rounded-3xl bg-card shadow-sm text-center">
              <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center mb-6">
                <Compass className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-3"><T>Aún no hay experiencias en tu carrito</T></h2>
              <p className="text-muted-foreground mb-8 max-w-md leading-relaxed">
                <T>Descubre nuestras rutas gastronómicas y culturales por México y arma tu próximo recorrido.</T>
              </p>
              <Link
                href={`/${locale}/experiencias`}
                className="px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-colors inline-flex items-center gap-2.5 shadow-md"
              >
                <T>Ver catálogo</T>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-10 items-start">

              <div className="lg:col-span-7 xl:col-span-8 space-y-6">
                {cart.items.map((item) => {
                  const itemImage = item.experience.images && item.experience.images.length > 0 ? item.experience.images[0] : '/placeholder.jpg';
                  return (
                    <article
                      key={`${item.activityId}-${item.date}`}
                      className="bg-card border border-border rounded-3xl p-5 md:p-6 shadow-sm flex flex-col sm:flex-row gap-6 relative"
                    >
                      <div className="w-full sm:w-48 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-muted shrink-0">
                        <img src={itemImage} alt={item.experience.title} className="w-full h-full object-cover" />
                      </div>

                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-semibold">
                              <T>{item.experience.plan_type}</T>
                            </span>
                            <button
                              onClick={() => removeFromCart(item.activityId, item.date)}
                              className="text-muted-foreground hover:text-primary transition-colors p-1"
                              aria-label="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <h3 className="text-xl md:text-2xl font-display font-bold text-foreground mb-3">
                            <T>{item.experience.title}</T>
                          </h3>

                          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground mb-5">
                            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" /> {item.experience.destination}</span>
                            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-primary" /> <T>{formatDate(item.date)}</T></span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                          <div className="flex items-center gap-3 border border-border rounded-full px-2 py-1 bg-background">
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:bg-muted disabled:opacity-30"
                              onClick={() => updateQuantity(item.activityId, item.date, item.people - 1)}
                              disabled={item.people <= 1}
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-semibold text-sm text-foreground w-6 text-center tabular-nums">{item.people}</span>
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center text-foreground/70 hover:bg-muted"
                              onClick={() => updateQuantity(item.activityId, item.date, item.people + 1)}
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-xl font-display font-bold text-foreground">{formatPrice(item.totalPrice)}</p>
                            <p className="text-[11px] font-medium text-primary"><T>IVA incluido</T></p>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
                <div className="bg-card border border-border rounded-3xl p-7 shadow-md">
                  <h2 className="text-xl font-display font-bold text-foreground mb-6 pb-4 border-b border-border">
                    <T>Resumen de compra</T>
                  </h2>
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span><T>Subtotal</T></span>
                      <span className="font-medium text-foreground">{formatPrice(cart.total)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span><T>Impuestos</T></span>
                      <span className="font-medium text-primary"><T>Incluidos</T></span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border mb-7">
                    <span className="text-xs font-medium text-muted-foreground block mb-1"><T>Total a pagar</T></span>
                    <span className="text-4xl font-display font-bold text-foreground">{formatPrice(cart.total)}</span>
                  </div>
                  <Link
                    href={`/${locale}/checkout`}
                    className="flex items-center justify-center w-full py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm transition-colors gap-2.5 shadow-md"
                  >
                    <T>Ir al pago seguro</T>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </aside>

            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
