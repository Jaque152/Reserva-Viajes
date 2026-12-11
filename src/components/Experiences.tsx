"use client";
import { useLocale } from 'next-intl';
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { T } from "@/components/T";

const categoryCards = [
  {
    id: 1,
    number: "01",
    title: "Talleres y Mercados",
    description: "Camina entre puestos locales, conoce ingredientes frescos y prepara recetas tradicionales junto a cocineras anfitrionas.",
    image: "https://images.unsplash.com/photo-1680992071073-cb1696ba8d3e?q=80&w=1000&auto=format&fit=crop",
    tag: "Un día",
    slug: "talleres-mercados"
  },
  {
    id: 2,
    number: "02",
    title: "Rutas Gastronómicas",
    description: "Circuitos de varios días para conocer a fondo un estado: moles oaxaqueños, cocina del Mayab, cacao tabasqueño y costa del Pacífico.",
    image: "https://images.unsplash.com/photo-1759299595850-24572dd0d447?q=80&w=1000&auto=format&fit=crop",
    tag: "Multi-día",
    slug: "rutas-regionales"
  },
  {
    id: 3,
    number: "03",
    title: "Vino, Queso y Café",
    description: "Catas guiadas en bodegas independientes, queserías artesanales y fincas cafetaleras de altura en Veracruz, Oaxaca y Baja California.",
    image: "https://images.unsplash.com/photo-1749423304391-c516357e5a44?q=80&w=1000&auto=format&fit=crop",
    tag: "Catas",
    slug: "rutas-vino-queso"
  }
];

const steps = [
  {
    num: "01",
    title: "Selecciona tu ruta",
    description: "Compara duraciones, destinos y lo que incluye cada experiencia en un solo vistazo."
  },
  {
    num: "02",
    title: "Personaliza tu fecha",
    description: "Elige el día ideal para tu grupo o solicita ajustes de horario y dieta."
  },
  {
    num: "03",
    title: "Confirma al instante",
    description: "Reserva en línea de forma segura y recibe tu itinerario directamente en tu correo."
  }
];

export function Experiences() {
  const locale = useLocale();

  return (
    <section id="experiencias" className="py-20 md:py-28 bg-background relative">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

        {/* BLOQUE 1: PROCESO EN LÍNEA */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-3">
              <T>Proceso simple</T>
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              <T>Reserva en tres pasos</T>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="bg-card border border-border rounded-2xl p-7 shadow-sm relative">
                <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-center mb-5 shadow-sm">
                  {step.num}
                </span>
                <h3 className="text-xl font-display font-bold text-foreground mb-2">
                  <T>{step.title}</T>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <T>{step.description}</T>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* BLOQUE 2: BENTO GRID DE CATEGORÍAS */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-2">
                <T>Colecciones</T>
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
                <T>Elige tu tipo de viaje</T>
              </h2>
            </div>
            <Link
              href={`/${locale}/experiencias`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <T>Ver todas las experiencias</T>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Tarjeta Principal Ancha */}
            <Link
              href={`/${locale}/experiencias?categoria=${categoryCards[0].slug}`}
              className="lg:col-span-7 group relative rounded-3xl overflow-hidden min-h-[380px] lg:min-h-[460px] flex items-end border border-border shadow-md"
            >
              <img
                src={categoryCards[0].image}
                alt={categoryCards[0].title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2933]/90 via-[#0F2933]/35 to-transparent" />
              <div className="relative z-10 p-7 md:p-9 text-white max-w-lg">
                <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold mb-3">
                  <T>{categoryCards[0].tag}</T>
                </span>
                <h3 className="text-2xl md:text-4xl font-display font-bold mb-2">
                  <T>{categoryCards[0].title}</T>
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-4">
                  <T>{categoryCards[0].description}</T>
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-300">
                  <T>Ver rutas</T> <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>

            {/* Dos Tarjetas Apiladas a la Derecha */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {categoryCards.slice(1).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/${locale}/experiencias?categoria=${cat.slug}`}
                  className="group relative rounded-3xl overflow-hidden flex-1 min-h-[218px] flex items-end border border-border shadow-md"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2933]/90 via-[#0F2933]/40 to-transparent" />
                  <div className="relative z-10 p-6 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold mb-2">
                      <T>{cat.tag}</T>
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-bold mb-1">
                      <T>{cat.title}</T>
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2 mb-2">
                      <T>{cat.description}</T>
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                      <T>Explorar</T> <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
