"use client";
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from "react";
import Link from "next/link";
import { T } from "@/components/T";
import { Plane } from "lucide-react";

export function Footer() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  const handleLang = (lang: string) => {
    startTransition(() => router.replace(pathname.replace(`/${locale}`, `/${lang}`) || `/${lang}`));
  };

  return (
    <footer className="bg-card text-foreground pt-16 pb-10 border-t-4 border-primary">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border">

          <div className="lg:col-span-5">
            <Link href={`/${locale}/`} className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                <Plane className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <span className="text-2xl font-display font-extrabold tracking-tight text-foreground">
                Reserva<span className="text-primary">Viajes</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-5">
              <T>
                Plataforma de experiencias gastronómicas y culturales por México con reserva directa y acompañamiento local.
              </T>
            </p>
            <p className="text-muted-foreground text-xs mb-1.5">
              Av. Bosque de los Cedros 100 · Bosques de las Lomas · 05120 · CDMX, México
            </p>
            <a
              href="mailto:cuentanos@reservaviajes.com.mx"
              className="text-sm font-semibold text-primary hover:underline"
            >
              cuentanos@reservaviajes.com.mx
            </a>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
              <T>Navegación</T>
            </h4>
            <ul className="flex flex-col gap-3 text-sm font-medium text-foreground/80">
              <li><Link href={`/${locale}/`} className="hover:text-primary transition-colors"><T>Inicio</T></Link></li>
              <li><Link href={`/${locale}/experiencias`} className="hover:text-primary transition-colors"><T>Experiencias</T></Link></li>
              <li><Link href={`/${locale}/nosotros`} className="hover:text-primary transition-colors"><T>Quiénes somos</T></Link></li>
              <li><Link href={`/${locale}/cotizar`} className="hover:text-primary transition-colors"><T>Cotizar a medida</T></Link></li>
              <li><Link href={`/${locale}/#contacto`} className="hover:text-primary transition-colors"><T>Ayuda</T></Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">
                <T>Idioma</T>
              </h4>
              <div className="inline-flex items-center rounded-xl border border-border p-1 bg-muted/50">
                <button
                  onClick={() => handleLang('es')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    locale === 'es' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Español
                </button>
                <button
                  onClick={() => handleLang('en')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    locale === 'en' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-2.5"><T>Pagos seguros con</T></p>
              <div className="flex gap-2">
                <div className="px-3 py-1.5 bg-background border border-border rounded-lg flex items-center justify-center">
                  <svg className="h-4" viewBox="0 0 780 500" fill="none"><rect width="780" height="500" rx="40" fill="white"/><path fill="#1434CB" d="M293.2 348.7l33.3-190.4h53.3l-33.3 190.4h-53.3zM500.8 163c-10.5-3.9-27-8.1-47.6-8.1-52.4 0-89.3 26.4-89.6 64.2-.3 28 26.5 43.6 46.7 52.9 20.7 9.5 27.7 15.6 27.6 24.1-.1 13-16.6 19-31.9 19-21.3 0-32.6-3-50.1-10.3l-6.9-3.1-7.5 43.8c12.4 5.4 35.5 10.1 59.4 10.4 55.7 0 91.9-26.1 92.3-66.5.2-22.2-14-39.1-44.6-53-18.6-9-30-15-29.9-24.1 0-8.1 9.6-16.7 30.5-16.7 17.4-.3 30 3.5 39.8 7.5l4.8 2.3 7.2-42.4h.8zM581.8 158.3h-41c-12.7 0-22.2 3.5-27.8 16.2l-78.8 178.2h55.7l11.1-29.1h68.1l6.5 29.1H624l-42.2-194.4zm-65.6 125.2c4.4-11.2 21.3-54.4 21.3-54.4-.3.5 4.4-11.4 7.1-18.7l3.6 16.9s10.2 46.6 12.4 56.2h-44.4z"/><path fill="#1434CB" d="M239.5 158.3L187.4 289l-5.5-26.8c-9.6-30.7-39.5-64-73-80.6l47.5 166.9h56l83.2-190.2h-56.1z"/><path fill="#F7B600" d="M146.9 158.3H61.3l-.6 3.5c66.4 16 110.3 54.7 128.5 101.2l-18.5-88.8c-3.2-12.1-12.5-15.5-23.8-15.9z"/></svg>
                </div>
                <div className="px-3 py-1.5 bg-background border border-border rounded-lg flex items-center justify-center">
                  <svg className="h-4" viewBox="0 0 152 100" fill="none"><rect width="152" height="100" rx="8" fill="white"/><circle cx="55" cy="50" r="30" fill="#EB001B"/><circle cx="97" cy="50" r="30" fill="#F79E1B"/><path d="M76 27.5C82.6 32.8 87 40.8 87 50C87 59.2 82.6 67.2 76 72.5C69.4 67.2 65 59.2 65 50C65 40.8 69.4 32.8 76 27.5Z" fill="#FF5F00"/></svg>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground pt-8">
          <p>© {new Date().getFullYear()} Reserva Viajes · reservaviajes.com.mx · <T>Todos los derechos reservados.</T></p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link href={`/${locale}/aviso-de-privacidad`} className="hover:text-primary transition-colors"><T>Aviso de Privacidad</T></Link>
            <Link href={`/${locale}/terminos-y-condiciones`} className="hover:text-primary transition-colors"><T>Términos y Condiciones</T></Link>
            <Link href={`/${locale}/politica-de-cancelacion`} className="hover:text-primary transition-colors"><T>Políticas de Reembolso</T></Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
