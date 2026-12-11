"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function Terminos() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Terms and Conditions" : "Términos y Condiciones",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Service Provider" : "Sección 1. Prestador del servicio",
      content: isEn
        ? `Reserva Viajes, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://reservaviajes.com.mx, and email cuentanos@reservaviajes.com.mx, provides these Terms and Conditions governing website access, bookings, and the contracting of gastronomic and cultural experiences in Mexico.`
        : `Reserva Viajes, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://reservaviajes.com.mx y correo cuentanos@reservaviajes.com.mx, establece estos Términos y Condiciones para regular el uso del sitio web, las reservaciones y la contratación de experiencias gastronómicas y culturales en México.`,
    },
    {
      heading: isEn ? "Section 2. Scope of Experiences" : "Sección 2. Alcance de los servicios",
      content: isEn
        ? `We curate and operate gastronomic and cultural experiences across Mexico, including guided routes, workshops, market tastings, and visits with traditional cooks, producers, and local hosts.`
        : `Ofrecemos experiencias gastronómicas y culturales en México, incluyendo recorridos guiados, talleres, degustaciones en mercados y encuentros con cocineras tradicionales, productores y anfitriones locales.`,
    },
    {
      heading: isEn ? "Section 3. Availability and Capacity" : "Sección 3. Disponibilidad y cupo",
      content: isEn
        ? `All experiences depend on date availability, seasonal schedules, limited group capacity, weather, safety conditions, and final confirmation.`
        : `Todas las experiencias se encuentran sujetas a disponibilidad, temporada, cupo limitado, condiciones climáticas, criterios de seguridad y confirmación definitiva.`,
    },
    {
      heading: isEn ? "Section 4. Booking Confirmation" : "Sección 4. Confirmación de reservas",
      content: isEn
        ? `A reservation becomes confirmed only once Reserva Viajes expressly accepts it and validates the corresponding payment.`
        : `Una reservación se considera confirmada únicamente tras la aceptación expresa de Reserva Viajes y la validación del pago correspondiente.`,
    },
    {
      heading: isEn ? "Section 5. Catalog and Tailored Routes" : "Sección 5. Experiencias de catálogo y a la medida",
      content: isEn
        ? `Catalog experiences specify their description, inclusions, exclusions, and rate per traveler. Tailored routes are governed by the approved proposal and these Terms and Conditions.`
        : `Las experiencias del catálogo detallan su descripción, inclusiones, exclusiones y tarifa por persona. Los viajes a la medida se rigen por la propuesta aprobada y estos Términos y Condiciones.`,
    },
    {
      heading: isEn ? "Section 6. Pricing and Taxes" : "Sección 6. Precios e impuestos",
      content: isEn
        ? `Published rates are stated in Mexican pesos (MXN), include VAT, and apply per person unless otherwise specified.`
        : `Las tarifas publicadas se expresan en pesos mexicanos (MXN), incluyen IVA y corresponden al precio por persona, salvo indicación distinta.`,
    },
    {
      heading: isEn ? "Section 7. Payment Methods" : "Sección 7. Medios de pago",
      content: isEn
        ? `Payments can be completed through the payment methods enabled on the website. Reserva Viajes is not obligated to confirm a booking until payment validation is complete.`
        : `Los pagos pueden realizarse mediante los métodos habilitados en el sitio web. Reserva Viajes no estará obligada a confirmar una reservación mientras el pago no haya sido validado.`,
    },
    {
      heading: isEn ? "Section 8. Inclusions and Exclusions" : "Sección 8. Inclusiones y exclusiones",
      content: isEn
        ? `Each experience page or custom proposal states what is included and excluded. Travelers should review these details carefully prior to booking.`
        : `Cada ficha de experiencia o propuesta personalizada indica expresamente lo incluido y lo no incluido. Te recomendamos revisar estos detalles antes de reservar.`,
    },
    {
      heading: isEn ? "Section 9. Attendance and Conduct" : "Sección 9. Asistencia, puntualidad y conducta",
      content: isEn
        ? `Travelers must arrive on time at the designated meeting point and follow safety guidance and respectful conduct toward local hosts and communities.`
        : `Las personas participantes deben presentarse puntualmente en el punto de encuentro acordado y observar las indicaciones de seguridad y trato respetuoso hacia anfitriones y comunidades.`,
    },
    {
      heading: isEn ? "Section 10. Intellectual Property" : "Sección 10. Propiedad intelectual",
      content: isEn
        ? `Texts, visual design, trademarks, logos, and website materials belong to Reserva Viajes or are used under valid authorization.`
        : `Los textos, diseño visual, marcas, logotipos y contenidos del sitio son propiedad de Reserva Viajes o se utilizan bajo autorización vigente.`,
    },
    {
      heading: isEn ? "Section 11. Governing Law" : "Sección 11. Legislación aplicable y jurisdicción",
      content: isEn
        ? `These Terms and Conditions are governed by the laws of the United Mexican States, without prejudice to the authority of PROFECO.`
        : `Estos Términos y Condiciones se rigen por las leyes de los Estados Unidos Mexicanos, sin perjuicio de la competencia de la Procuraduría Federal del Consumidor (PROFECO).`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Terms and Conditions" : "Términos y Condiciones"}
      sections={sections}
    />
  );
}
