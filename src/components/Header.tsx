"use client";

import { T } from "@/components/T";
import { useLocale } from 'next-intl';
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Plane } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: <T>Inicio</T> },
  { href: "/experiencias", label: <T>Experiencias</T> },
  { href: "/nosotros", label: <T>Quiénes somos</T> },
  { href: "/#contacto", label: <T>Ayuda</T> },
];

export function Header() {
  const locale = useLocale();
  const pathname = usePathname();
  const [showMiniCart, setShowMiniCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cart, getItemCount } = useCart();
  const itemCount = getItemCount();

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !isScrolled;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency", currency: "MXN", minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-5"
          : "bg-card/95 backdrop-blur-lg border-b border-border shadow-sm py-3.5"
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 flex items-center justify-between">

        {/* LOGO RESERVA VIAJES */}
        <Link href={`/${locale}/`} className="relative z-50 flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Plane className="w-4 h-4" strokeWidth={2.2} />
          </span>
          <span
            className={`text-xl font-display font-extrabold tracking-tight whitespace-nowrap transition-colors ${
              isTransparent ? "text-white" : "text-foreground"
            }`}
          >
            Reserva<span className={isTransparent ? "text-teal-300" : "text-primary"}>Viajes</span>
          </span>
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, index) => {
            const fullHref = `/${locale}${link.href}`;
            const isActive = pathname === fullHref || (link.href === "/" && isHome);
            return (
              <Link
                key={index}
                href={fullHref}
                className={`text-sm font-medium transition-colors ${
                  isTransparent
                    ? isActive ? "text-teal-300 font-semibold" : "text-white/85 hover:text-white"
                    : isActive ? "text-primary font-semibold" : "text-foreground/75 hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Acciones Derecha */}
        <div className="flex items-center gap-3 relative z-50">
          <Link
            href={`/${locale}/cotizar`}
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              isTransparent
                ? "bg-white/15 text-white border border-white/25 hover:bg-white hover:text-foreground backdrop-blur-md"
                : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
            }`}
          >
            <T>Cotizar a medida</T>
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setShowMiniCart(true)}
            onMouseLeave={() => setShowMiniCart(false)}
          >
            <Link
              href={`/${locale}/carrito`}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all ${
                isTransparent
                  ? "bg-white/15 border-white/25 text-white hover:bg-white/25 backdrop-blur-md"
                  : "bg-secondary/70 border-border text-foreground hover:border-primary/50"
              }`}
            >
              <ShoppingBag className={`w-4 h-4 ${isTransparent ? "text-teal-300" : "text-primary"}`} strokeWidth={2} />
              <span className="text-xs font-bold tabular-nums">{itemCount}</span>
            </Link>

            {/* Mini Cart */}
            {showMiniCart && (
              <div className="absolute right-0 top-full mt-3 w-80 bg-card rounded-2xl overflow-hidden z-50 border border-border shadow-xl">
                <div className="px-5 py-3.5 border-b border-border flex items-center justify-between bg-muted/40">
                  <h3 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                    <T>Tu Reserva</T>
                  </h3>
                  <span className="text-xs font-bold text-primary">{itemCount} <T>items</T></span>
                </div>
                {cart.items.length === 0 ? (
                  <div className="p-8 text-center flex flex-col items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-primary" strokeWidth={1.6} />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      <T>No hay rutas en tu lista</T>
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto p-4 flex flex-col gap-3">
                      {cart.items.slice(0, 3).map((item) => {
                        const miniImage = item.experience.images && item.experience.images.length > 0
                          ? item.experience.images[0]
                          : '/placeholder.jpg';
                        return (
                          <div key={`${item.activityId}-${item.date}`} className="flex gap-3 items-center p-2 rounded-xl hover:bg-muted/50 transition-colors">
                            <img src={miniImage} className="w-14 h-14 rounded-lg object-cover border border-border" alt={item.experience.title} />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-foreground truncate"><T>{item.experience.title}</T></h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{item.people} <T>viajeros</T></p>
                              <p className="text-sm font-bold text-primary mt-0.5">{formatPrice(item.totalPrice)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="p-4 border-t border-border bg-muted/30">
                      <Link
                        href={`/${locale}/carrito`}
                        className="block w-full py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-center text-xs font-semibold"
                      >
                        <T>Ir a pagar</T>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            className={`lg:hidden p-2 rounded-xl border transition-colors ${
              isTransparent
                ? "bg-white/15 border-white/25 text-white"
                : "bg-card border-border text-foreground hover:text-primary"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-card/98 backdrop-blur-xl z-40 flex flex-col justify-center items-center p-6">
          <nav className="flex flex-col items-center gap-5 w-full max-w-xs">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={`/${locale}${link.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-2xl font-display font-bold text-foreground hover:text-primary transition-colors border-b border-border/60"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/cotizar`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 w-full py-3.5 rounded-xl bg-primary text-primary-foreground text-center font-semibold text-sm shadow-md"
            >
              <T>Cotizar a medida</T>
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-xl border border-border bg-background text-foreground"
            aria-label="Cerrar menú"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      )}
    </header>
  );
}
