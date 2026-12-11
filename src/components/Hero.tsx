"use client";
import { ArrowRight, Compass, Utensils, Wine, Sparkles } from "lucide-react";
import { useLocale } from 'next-intl';
import Link from "next/link";
import { T } from "@/components/T";

export function Hero() {
  const locale = useLocale();

  const quickLinks = [
    { icon: Utensils, label: "Talleres y Mercados", href: `/${locale}/experiencias?categoria=talleres-mercados` },
    { icon: Compass, label: "Rutas Regionales", href: `/${locale}/experiencias?categoria=rutas-regionales` },
    { icon: Wine, label: "Vino y Queso", href: `/${locale}/experiencias?categoria=rutas-vino-queso` },
    { icon: Sparkles, label: "Viaje a la Medida", href: `/${locale}/cotizar` },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-foreground pt-28 pb-16">
      {/* Fondo Panorámico con velo azul marino */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1772049214534-8d3e8ae7d025?q=80&w=2070&auto=format&fit=crop"
          alt="Reserva Viajes — turismo y gastronomía por México"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2933]/80 via-[#0F2933]/65 to-[#0F2933]/90" />
      </div>

      {/* Contenido Centrado */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 relative z-10 w-full text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/20 border border-teal-300/30 text-teal-200 text-xs font-semibold mb-6 backdrop-blur-md">
          <Compass className="w-3.5 h-3.5 text-teal-300" />
          <T>Experiencias verificadas en México</T>
        </span>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.05] max-w-4xl mx-auto mb-6">
          <T>Descubre México a través de su</T>{" "}
          <span className="text-teal-300">
            <T>cocina y cultura</T>
          </span>
        </h1>

        <p className="text-base md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
          <T>
            Reserva recorridos por mercados tradicionales, cocinas regionales, viñedos y rutas cafetaleras con confirmación rápida y atención personalizada.
          </T>
        </p>

        {/* Barra de accesos rápidos flotante */}
        <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-xl border border-border rounded-2xl p-3 shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-2">
          {quickLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl hover:bg-secondary text-foreground hover:text-primary transition-colors text-xs sm:text-sm font-semibold"
              >
                <Icon className="w-4 h-4 text-primary shrink-0" />
                <span className="truncate"><T>{item.label}</T></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
