"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { T } from "@/components/T";
import { HelpCircle } from "lucide-react";

export default function SobreNosotrosPage() {
  const faqs = [
    {
      q: "¿Cómo puedo apartar mi lugar en una experiencia?",
      a: "Selecciona la ruta que prefieras y elige tu fecha directamente en línea, o escríbenos para diseñar un recorrido privado. Confirmamos disponibilidad en menos de 24 horas y te enviamos tu enlace de pago seguro."
    },
    {
      q: "¿Qué cubren las tarifas publicadas?",
      a: "Todos nuestros precios están en pesos mexicanos (MXN) con IVA incluido. Integran anfitriones locales, degustaciones, entradas y traslados internos indicados en cada ficha. Vuelos y hospedaje aplican solo en circuitos de varios días donde se especifique."
    },
    {
      q: "¿Se pueden organizar salidas privadas o corporativas?",
      a: "Claro. Adaptamos cualquier recorrido para parejas, familias o grupos de empresa, ajustando horarios, ritmo y logística según sus necesidades."
    },
    {
      q: "¿Qué métodos de pago aceptan y cuál es la política de cambios?",
      a: "Aceptamos tarjetas Visa, Mastercard y transferencias. Puedes cancelar con reembolso total hasta 14 días naturales antes de iniciar una ruta estándar (revisa las condiciones específicas para viajes a la medida o de varios días)."
    },
    {
      q: "¿Cuentan con experiencias en inglés?",
      a: "Nuestros anfitriones operan en español de forma habitual y disponemos de guías bilingües español/inglés solicitándolo al momento de tu reserva."
    },
    {
      q: "¿Atienden alergias o preferencias alimentarias?",
      a: "Sí. Podemos coordinar menús vegetarianos, veganos o libres de alérgenos si nos lo indicas con anticipación en tu reserva."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 w-full relative z-10 pt-32 pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          <section className="max-w-3xl mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-4">
              <T>Sobre Reserva Viajes</T>
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight mb-5">
              <T>Rutas auténticas, claras y sin contratiempos.</T>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              <T>Enlazamos a viajeros con cocineras tradicionales, productores y anfitriones locales en México con logística transparente desde el primer clic.</T>
            </p>
          </section>

          <figure className="w-full h-[42vh] md:h-[58vh] relative overflow-hidden rounded-[2rem] bg-muted mb-16 border border-border shadow-md">
            <img
              src="https://images.unsplash.com/photo-1764555470026-68c2bd8e200e?q=80&w=1600&auto=format&fit=crop"
              alt="Experiencias gastronómicas y hospitalidad local con Reserva Viajes"
              className="w-full h-full object-cover"
            />
          </figure>

          <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-20 bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider block mb-2">
                <T>Nuestra manera de viajar</T>
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                <T>Hospitalidad directa y trato justo</T>
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-muted-foreground text-base leading-relaxed">
              <p className="text-foreground text-lg font-medium leading-relaxed">
                <T>Creemos que conocer un lugar empieza por sentarse a la mesa con quienes mantienen vivas sus tradiciones culinarias y culturales.</T>
              </p>
              <p>
                <T>En Reserva Viajes colaboramos directamente con familias, mercados, fincas y talleres locales. Así aseguramos ingresos justos en cada comunidad y total claridad para ti antes de salir de viaje.</T>
              </p>
            </div>
          </section>

          <section className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <T>Preguntas frecuentes</T>
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-3">
                <T>Resolvemos tus dudas</T>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <T>Información esencial sobre reservaciones, pagos seguros y ajustes a la medida.</T>
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-6 md:p-7 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-secondary text-primary text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-display font-bold text-foreground mb-2">
                        <T>{faq.q}</T>
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        <T>{faq.a}</T>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
