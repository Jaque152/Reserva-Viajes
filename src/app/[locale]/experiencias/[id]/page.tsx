"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from '@/lib/supabase';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Experience } from "@/lib/types";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";
import { useLocale } from 'next-intl';
import { Check, Minus, Plus, Loader2, MapPin, Clock, ArrowRight } from "lucide-react";

const BRAND_KEY = "reserva_viajes";

interface WidgetProps {
  experience: Experience;
  selectedDate: string;
  setSelectedDate: (val: string) => void;
  people: number;
  setPeople: (val: number) => void;
  customDestination: string;
  setCustomDestination: (val: string) => void;
  isAdding: boolean;
  handleAddToCart: () => void;
  formatPrice: (price: number) => string;
  isPersonalized: boolean;
  phDestino: string;
}

const BookingWidget = ({
  experience, selectedDate, setSelectedDate, people, setPeople,
  customDestination, setCustomDestination, isAdding, handleAddToCart, formatPrice, isPersonalized, phDestino
}: WidgetProps) => {
  const minDateStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  return (
    <div className="bg-card border border-border rounded-3xl shadow-lg sticky top-28 overflow-hidden">
      <div className="h-1.5 w-full bg-primary" />

      <div className="p-7 md:p-8 flex flex-col">
        <div className="mb-6 pb-6 border-b border-border">
          <span className="text-xs font-medium text-muted-foreground block mb-1">
            <T>Tarifa por viajero</T>
          </span>
          <span className="text-3xl md:text-4xl font-display font-bold text-foreground block">
            {formatPrice(experience.price)}
          </span>
          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-semibold">
            <T>IVA incluido · Confirmación inmediata</T>
          </span>
        </div>

        <div className="space-y-5">
          {isPersonalized && (
            <div>
              <label className="text-xs font-semibold text-foreground/80 mb-2 block"><T>Ciudad o región elegida</T></label>
              <input
                type="text"
                value={customDestination}
                onChange={(e) => setCustomDestination(e.target.value)}
                placeholder={phDestino}
                className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-foreground/80 mb-2 block"><T>Elige tu fecha</T></label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={minDateStr}
              style={{ colorScheme: 'light' }}
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground/80 mb-2 block"><T>Cantidad de viajeros</T></label>
            <div className="flex items-center justify-between border border-border rounded-xl h-12 bg-background px-2">
              <button
                type="button"
                className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-muted text-foreground transition-colors"
                onClick={() => setPeople(Math.max(1, people - 1))}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-semibold text-base text-foreground tabular-nums">{people}</span>
              <button
                type="button"
                className="h-9 w-9 rounded-lg flex items-center justify-center hover:bg-muted text-foreground transition-colors"
                onClick={() => setPeople(people + 1)}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-4 rounded-full text-sm transition-colors flex items-center justify-center gap-2.5 disabled:opacity-40 mt-7 shadow-md"
          onClick={handleAddToCart}
          disabled={!selectedDate || isAdding || (isPersonalized && !customDestination.trim())}
        >
          {isAdding ? <Loader2 className="animate-spin w-4 h-4" /> : null}
          {isAdding ? <T>Agregando...</T> : <T>Apartar lugar</T>}
          {!isAdding && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default function ExperienceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const locale = useLocale();
  const { addToCart } = useCart();
  const phDestino = useT("Ej. Riviera Maya, Oaxaca, Baja California...");

  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedDate, setSelectedDate] = useState("");
  const [people, setPeople] = useState(1);
  const [customDestination, setCustomDestination] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    async function loadFullDetail() {
      if (!params.id) return;
      setLoading(true);
      try {
        const { data: activity } = await supabase
          .from('activities_rutae')
          .select('*, categories:categories_rutae(name, slug)')
          .eq('id', params.id)
          .single();
        if (activity) {
          const row = activity as Experience & { brand_images?: Record<string, string[]> | null };
          const customBrandImages = row.brand_images?.[BRAND_KEY];
          const resolvedImages = customBrandImages && customBrandImages.length > 0
            ? customBrandImages
            : (row.images || []);
          setExperience({ ...row, images: resolvedImages });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    loadFullDetail();
  }, [params.id]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);
  };

  const isPersonalized = experience?.plan_type === 'PERSONALIZADA';

  const handleAddToCart = () => {
    if (!experience || !selectedDate) return;
    if (isPersonalized && !customDestination.trim()) return;

    setIsAdding(true);
    const experienceToCart = isPersonalized ? { ...experience, destination: customDestination } : experience;

    addToCart({
      activityId: experience.id,
      experience: experienceToCart,
      date: selectedDate,
      people: people,
      pricePerPerson: Number(experience.price),
    });

    setTimeout(() => {
      setIsAdding(false);
      router.push(`/${locale}/carrito`);
    }, 500);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-10 h-10 animate-spin text-primary" />
    </div>
  );

  if (!experience) return null;

  const mainImage = experience.images?.length > 0 ? experience.images[0] : '/placeholder.jpg';

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 w-full relative z-10 pt-32 pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold">
                <T>{experience.plan_type}</T>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {isPersonalized && customDestination ? customDestination : <T>{experience.destination}</T>}
              </span>
              {experience.logistics?.duracion_estimada && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  <T>{experience.logistics.duracion_estimada}</T>
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight max-w-4xl">
              <T>{experience.title}</T>
            </h1>
          </header>

          <figure className="w-full aspect-[16/9] md:aspect-[21/9] relative overflow-hidden rounded-3xl bg-muted mb-12 border border-border shadow-sm">
            <img
              src={mainImage}
              alt={experience.title}
              className="w-full h-full object-cover"
            />
          </figure>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            <div className="lg:col-span-7 space-y-10">
              <section className="bg-card border border-border rounded-3xl p-7 md:p-8 shadow-sm">
                <h2 className="text-2xl font-display font-bold text-foreground mb-4">
                  <T>Detalles de la experiencia</T>
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed whitespace-pre-wrap">
                  <T>{experience.description}</T>
                </p>
              </section>

              {experience.suggested_route && experience.suggested_route.length > 0 && (
                <section className="bg-card border border-border rounded-3xl p-7 md:p-8 shadow-sm">
                  <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                    <T>Itinerario paso a paso</T>
                  </h2>
                  <div className="flex flex-col gap-4">
                    {experience.suggested_route.map((step, i) => (
                      <div key={i} className="flex gap-4 items-start p-4 rounded-2xl bg-background border border-border">
                        <span className="w-8 h-8 rounded-lg bg-secondary text-primary text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className="text-foreground/85 text-sm md:text-base leading-relaxed pt-0.5">
                          <T>{step}</T>
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section className="grid sm:grid-cols-2 gap-6">
                {experience.included && experience.included.length > 0 && (
                  <div className="bg-secondary/40 border border-border rounded-3xl p-6 md:p-7">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-5 flex items-center gap-2">
                      <Check className="w-4 h-4 text-primary" />
                      <T>Incluido en tu reserva</T>
                    </h3>
                    <ul className="space-y-3">
                      {experience.included.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/85 leading-relaxed"><T>{inc}</T></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {experience.logistics?.no_incluye && experience.logistics.no_incluye.length > 0 && (
                  <div className="bg-card border border-border rounded-3xl p-6 md:p-7">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-5 flex items-center gap-2">
                      <Minus className="w-4 h-4 text-muted-foreground" />
                      <T>No incluido</T>
                    </h3>
                    <ul className="space-y-3">
                      {experience.logistics.no_incluye.map((noInc, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-muted-foreground">
                          <Minus className="w-4 h-4 shrink-0 mt-0.5" />
                          <span className="text-sm leading-relaxed"><T>{noInc}</T></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            </div>

            <aside className="lg:col-span-5 w-full">
              <BookingWidget
                experience={experience}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                people={people}
                setPeople={setPeople}
                customDestination={customDestination}
                setCustomDestination={setCustomDestination}
                isAdding={isAdding}
                handleAddToCart={handleAddToCart}
                formatPrice={formatPrice}
                isPersonalized={isPersonalized}
                phDestino={phDestino}
              />
            </aside>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
