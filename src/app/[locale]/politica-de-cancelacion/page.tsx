"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function PoliticasReembolso() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Cancellation and Refund Policy" : "Política de Cancelaciones y Reembolsos",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Support Channel" : "Sección 1. Canal de atención",
      content: isEn
        ? `Reserva Viajes, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://reservaviajes.com.mx, and email cuentanos@reservaviajes.com.mx, processes all cancellation, rescheduling, and refund requests.`
        : `En Reserva Viajes, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://reservaviajes.com.mx y correo cuentanos@reservaviajes.com.mx, atendemos todas las solicitudes de cancelación, cambio de fecha y reembolso.`,
    },
    {
      heading: isEn ? "Section 2. Cancellations 14 or More Days in Advance" : "Sección 2. Cancelación con 14 días o más de anticipación",
      content: isEn
        ? `When a cancellation is requested 14 or more calendar days before the scheduled start, a refund of the amount paid applies, minus any documented non-recoverable charges already committed to third-party suppliers.`
        : `Cuando la cancelación se solicite con 14 días naturales o más de anticipación respecto al inicio de la experiencia, procederá el reembolso del monto pagado, salvo deducciones comprobables por cargos no recuperables ya comprometidos con terceros.`,
    },
    {
      heading: isEn ? "Section 3. Cancellations Less Than 14 Days in Advance" : "Sección 3. Cancelación con menos de 14 días de anticipación",
      content: isEn
        ? `Requests submitted within the 13 calendar days prior to the experience may qualify for a partial refund or no refund, depending on operational commitments already assumed.`
        : `Las solicitudes recibidas dentro de los 13 días naturales previos al inicio podrán ser objeto de reembolso parcial o improcedente, según los compromisos operativos ya cubiertos.`,
    },
    {
      heading: isEn ? "Section 4. Multi-Day and Tailored Trips" : "Sección 4. Circuitos de varios días y viajes a la medida",
      content: isEn
        ? `Multi-day itineraries or custom trips that include lodging, private transport, or advance supplier deposits may carry stricter cancellation terms as specified upon confirmation.`
        : `En rutas de varios días o experiencias a la medida que integren hospedaje, transporte privado o anticipos a proveedores, podrán aplicar condiciones más estrictas informadas al momento de confirmar.`,
    },
    {
      heading: isEn ? "Section 5. Weather, Safety, or Operational Cancellations" : "Sección 5. Causas climáticas, de seguridad u operativas",
      content: isEn
        ? `If an experience cannot operate due to weather, safety, or circumstances beyond Reserva Viajes' control, a full refund of the unprovided experience will be issued.`
        : `Si una experiencia debe suspenderse por clima, seguridad o causas ajenas a Reserva Viajes, procederá el reembolso íntegro del importe pagado por la actividad no realizada.`,
    },
    {
      heading: isEn ? "Section 6. How to Submit a Request" : "Sección 6. Cómo solicitar un reembolso o cambio",
      content: isEn
        ? `Email cuentanos@reservaviajes.com.mx with the subject "Cancellation and/or Refund", sharing the booking holder's name, experience, start date, amount paid, and reason. We respond within 5 business days.`
        : `Envía un correo a cuentanos@reservaviajes.com.mx con el asunto “Cancelación y/o Reembolso”, indicando nombre del titular, experiencia, fecha de inicio, monto pagado y motivo. Responderemos en un máximo de 5 días hábiles.`,
    },
    {
      heading: isEn ? "Section 7. Chargebacks and Applicable Law" : "Sección 7. Contracargos y ley aplicable",
      content: isEn
        ? `Before initiating a chargeback, please contact Reserva Viajes directly at cuentanos@reservaviajes.com.mx. This policy is governed by the laws of the United Mexican States.`
        : `Antes de iniciar un contracargo bancario, te pedimos contactarnos primero en cuentanos@reservaviajes.com.mx. Esta política se rige por las leyes de los Estados Unidos Mexicanos.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Cancellation and Refund Policy" : "Política de Cancelaciones y Reembolsos"}
      sections={sections}
    />
  );
}
