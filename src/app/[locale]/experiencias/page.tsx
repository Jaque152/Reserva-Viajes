"use client";
import { useLocale } from 'next-intl';
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { supabase } from '@/lib/supabase';
import { Search, ArrowRight, Loader2, Compass, MapPin } from "lucide-react";
import { Experience, SupabaseExperienceResponse } from "@/lib/types";
import { T } from "@/components/T";
import { useT } from "@/hooks/useT";

const BRAND_KEY = "reserva_viajes";

type MultiBrandExperienceRow = SupabaseExperienceResponse & {
  brand_images?: Record<string, string[]> | null;
};

function ExperienciasContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("categoria");
  const locale = useLocale();

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [searchTerm, setSearchTerm] = useState("");

  const phSearch = useT("Buscar destino, sabor o actividad...");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const { data: catData } = await supabase.from('categories_rutae').select('*');
        if (catData) setCategories(catData);

        const { data: actData } = await supabase
          .from('activities_rutae')
          .select(`
            id, title, slug, plan_type, destination, price, description, images, brand_images, category_id,
            categories:categories_rutae (id, name, slug)
          `);

        if (actData) {
          const mappedData: Experience[] = (actData as unknown as MultiBrandExperienceRow[]).map((item) => {
            const customBrandImages = item.brand_images?.[BRAND_KEY];
            const resolvedImages = customBrandImages && customBrandImages.length > 0
              ? customBrandImages
              : (item.images || []);

            return {
              id: item.id,
              title: item.title,
              slug: item.slug,
              plan_type: item.plan_type,
              destination: item.destination,
              price: item.price,
              currency: item.currency || 'MXN',
              tax_included: item.tax_included !== false,
              description: item.description || "",
              images: resolvedImages,
              category_id: item.category_id,
              categories: item.categories || undefined,
              suggested_route: [],
              included: [],
              logistics: {}
            };
          });
          setExperiences(mappedData);
        }
      } catch (error) {
        console.error("Error fetchData:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredExperiences = experiences.filter((exp) => {
    const matchesCategory = !selectedCategory || exp.categories?.slug === selectedCategory;
    const matchesSearch = !searchTerm ||
      exp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.destination.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) => {
    const formatter = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 });
    return `${formatter.format(price)} MXN`;
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Loader2 className="w-10 h-10 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background relative">
      <Header />

      <main className="flex-1 w-full relative z-10 pt-32 pb-24">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                <T>Selección Reserva Viajes</T>
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight">
                <T>Explora nuestros destinos</T>
              </h1>
            </div>

            <div className="w-full lg:w-80">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  placeholder={phSearch}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground/60 transition-all"
                />
              </div>
            </div>
          </div>

          <div
            className="w-full overflow-x-auto pb-4 mb-10 border-b border-border [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <nav className="flex items-center gap-2.5 min-w-max">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                  !selectedCategory
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                }`}
              >
                <T>Todas las opciones</T>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat.slug
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  <T>{cat.name}</T>
                </button>
              ))}
            </nav>
          </div>

          {filteredExperiences.length === 0 ? (
            <div className="text-center py-24 px-6 bg-card border border-border rounded-3xl flex flex-col items-center justify-center">
              <Compass className="w-12 h-12 text-muted-foreground/40 mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-display font-bold text-foreground mb-2"><T>No encontramos coincidencias</T></h3>
              <p className="text-muted-foreground text-sm"><T>Intenta con otra palabra clave o muestra todas las categorías.</T></p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredExperiences.map((exp) => {
                const thumbImage = exp.images?.length > 0 ? exp.images[0] : '/placeholder.jpg';

                return (
                  <article
                    key={exp.id}
                    className="group bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <Link href={`/${locale}/experiencias/${exp.id}`} className="relative aspect-[4/3] overflow-hidden bg-muted block">
                      <Image
                        src={thumbImage}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-md text-xs font-semibold text-foreground border border-border/50 flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-primary" />
                        <T>{exp.destination}</T>
                      </span>
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary block mb-2">
                          <T>{exp.plan_type}</T>
                        </span>
                        <h3 className="text-xl font-display font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                          <Link href={`/${locale}/experiencias/${exp.id}`}>
                            <T>{exp.title}</T>
                          </Link>
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                          <T>{exp.description}</T>
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
                        <div>
                          <span className="block text-[11px] text-muted-foreground"><T>Desde</T></span>
                          <span className="text-lg font-display font-bold text-foreground">{formatPrice(exp.price)}</span>
                        </div>

                        <Link
                          href={`/${locale}/experiencias/${exp.id}`}
                          className="w-10 h-10 rounded-full bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center transition-colors shrink-0"
                          aria-label={exp.title}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function ExperienciasPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    }>
      <ExperienciasContent />
    </Suspense>
  );
}
