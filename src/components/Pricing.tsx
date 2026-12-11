"use client";
import { useLocale } from 'next-intl';
import { ArrowRight, CheckCircle2, Compass, Shield, Clock } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

export function Pricing() {
  const locale = useLocale();

  const benefits = [
    {
      icon: Compass,
      title: "Rutas curadas",
      description: "Recorridos diseñados con anfitriones locales reales, lejos de los circuitos genéricos."
    },
    {
      icon: CheckCircle2,
      title: "Todo claro",
      description: "Precios con IVA incluido y desglose exacto de lo que contempla tu viaje."
    },
    {
      icon: Clock,
      title: "A tu tiempo",
      description: "Opciones de medio día o circuitos completos adaptados al tamaño de tu grupo."
    },
    {
      icon: Shield,
      title: "Reserva protegida",
      description: "Pagos cifrados con Etomin y seguimiento directo por correo de principio a fin."
    }
  ];

  return (
    <section id="precios" className="py-20 md:py-24 bg-foreground text-background relative overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/25 text-teal-300 text-xs font-semibold mb-4">
              <T>Ventajas Reserva Viajes</T>
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight mb-4">
              <T>Viaja con respaldo y sin contratiempos</T>
            </h2>
            <p className="text-white/75 text-base leading-relaxed">
              <T>Nos encargamos de la logística local para que solo te dediques a disfrutar cada destino.</T>
            </p>
          </div>

          <Link
            href={`/${locale}/cotizar`}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all shadow-lg shrink-0"
          >
            <T>Cotizar experiencia</T>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-teal-400/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/20 text-teal-300 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-white mb-2">
                  <T>{item.title}</T>
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  <T>{item.description}</T>
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
