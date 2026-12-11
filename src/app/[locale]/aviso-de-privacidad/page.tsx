"use client";

import { useLocale } from "next-intl";
import { LegalPage } from "@/components/LegalPage";

export default function AvisoDePrivacidad() {
  const locale = useLocale();
  const isEn = locale === "en";

  const sections = [
    {
      heading: isEn ? "Privacy Notice" : "Aviso de Privacidad",
      content: isEn ? `Effective date: December 2026` : `Fecha de vigencia: Diciembre 2026`,
    },
    {
      heading: isEn ? "Section 1. Data Controller Identity" : "Sección 1. Responsable del tratamiento",
      content: isEn
        ? `At Reserva Viajes, located at Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Mexico City, CDMX, website https://reservaviajes.com.mx, and email cuentanos@reservaviajes.com.mx, we act as the data controller for your personal data in accordance with Mexican personal data protection laws.

This notice applies to personal data collected through our website, contact forms, booking forms, tailored trip forms, email, messaging, customer support, and payment workflows linked to our gastronomic and cultural experiences in Mexico.`
        : `En Reserva Viajes, con domicilio en Av. Bosque de los Cedros 100, Bosques de las Lomas, 05120 Ciudad de México, CDMX, sitio https://reservaviajes.com.mx y correo cuentanos@reservaviajes.com.mx, actuamos como responsables del tratamiento de tus datos personales conforme a la legislación mexicana aplicable.

Este aviso abarca los datos recabados mediante nuestro sitio web, formularios de contacto, reservación y viajes a la medida, correo electrónico, mensajería, atención a viajeros y procesos de pago relacionados con nuestras experiencias gastronómicas y culturales en México.`,
    },
    {
      heading: isEn ? "Section 2. Personal Data We Collect" : "Sección 2. Datos personales que recabamos",
      content: isEn
        ? `We may collect identification and contact details such as first name, last name, email address, phone number, and city or country of origin when you contact us or start a booking.

We may also collect trip details including the selected experience, destination, tentative dates, number of travelers, group profile, estimated budget, preferences, and special notes you provide.

When completing a reservation or payment, we collect transaction records such as the reserved experience, amount, date, reference folio, confirmation status, and billing information. Full card details are processed directly by authorized payment gateways.

While browsing https://reservaviajes.com.mx, technical data such as IP address, browser type, operating system, visited pages, and cookie preferences may also be recorded.`
        : `Podemos recabar datos de identificación y contacto como nombre, apellidos, correo electrónico, teléfono y ciudad o país de procedencia cuando nos escribes o inicias una reserva.

También recabamos información vinculada con tu solicitud o compra, incluyendo la experiencia elegida, destino, fechas tentativas, número de viajeros, tipo de grupo, presupuesto estimado, preferencias y comentarios adicionales.

Al formalizar una reserva o pago, recabamos datos operativos y de transacción como experiencia contratada, importe, fecha, folio, confirmaciones, estatus de pago y datos de facturación. Los datos completos de tarjeta son procesados directamente por los proveedores de pago habilitados.

Durante tu navegación en https://reservaviajes.com.mx podemos registrar datos técnicos y de uso como dirección IP, navegador, sistema operativo, páginas consultadas y preferencias de cookies.`,
    },
    {
      heading: isEn ? "Section 3. Third-Party and Minors' Data" : "Sección 3. Datos de terceros y menores",
      content: isEn
        ? `If you book on behalf of other travelers, you confirm that you are authorized to share their details and inform them of this notice.

Please provide only the information strictly necessary to coordinate the experience. Details regarding minors, food allergies, dietary restrictions, health conditions, or mobility needs should only be shared when essential for safety or proper operation.`
        : `Si realizas una reservación a nombre de otras personas, declaras contar con autorización para proporcionar sus datos y darles a conocer este aviso.

Te pedimos compartir únicamente la información indispensable para coordinar la experiencia. Cualquier dato sobre menores de edad, alergias, restricciones alimentarias, salud o movilidad deberá enviarse solo cuando sea necesario para la seguridad y correcta operación del recorrido.`,
    },
    {
      heading: isEn ? "Section 4. Purposes of Processing" : "Sección 4. Finalidades del tratamiento",
      content: isEn
        ? `We use your personal data for primary purposes required to deliver our services: answering inquiries, preparing custom quotes, managing bookings, operating gastronomic and cultural routes, processing payments, issuing invoices when applicable, and providing pre-, during-, and post-trip support.

We may also send you updates or travel recommendations from Reserva Viajes. If you prefer not to receive these secondary communications, email cuentanos@reservaviajes.com.mx indicating your preference.`
        : `Utilizamos tus datos personales para finalidades primarias necesarias para atenderte: responder consultas, elaborar cotizaciones, gestionar reservaciones, coordinar experiencias gastronómicas y culturales, procesar pagos, emitir comprobantes fiscales cuando corresponda y brindar soporte antes, durante y después del viaje.

De forma adicional, podremos enviarte novedades o sugerencias de Reserva Viajes. Si no deseas recibir estas comunicaciones secundarias, escríbenos a cuentanos@reservaviajes.com.mx manifestando tu negativa.`,
    },
    {
      heading: isEn ? "Section 5. Data Sharing" : "Sección 5. Transferencia y remisión de datos",
      content: isEn
        ? `We may share your data with technology, hosting, email, and payment providers acting on our behalf, as well as the minimum operational details required by local guides, traditional cooks, producers, transport, or lodging partners involved in your itinerary.`
        : `Podemos remitir tus datos a proveedores tecnológicos, de alojamiento web, mensajería o procesamiento de pagos que operan por nuestra cuenta, y compartir la información operativa mínima con guías, cocineras tradicionales, productores, transportistas o alojamientos participantes en tu itinerario.`,
    },
    {
      heading: isEn ? "Section 6. Cookies and Similar Technologies" : "Sección 6. Cookies y tecnologías similares",
      content: isEn
        ? `https://reservaviajes.com.mx uses cookies and similar technologies for technical operation, preference memory, and usage analytics. You can manage or disable cookies through your browser settings.`
        : `En https://reservaviajes.com.mx utilizamos cookies y tecnologías similares para la operación técnica del sitio, recordar preferencias y obtener estadísticas de navegación. Puedes deshabilitarlas desde la configuración de tu navegador.`,
    },
    {
      heading: isEn ? "Section 7. Retention Period" : "Sección 7. Plazo de conservación",
      content: isEn
        ? `We retain your personal data only as long as necessary to fulfill the stated purposes, manage reservations, and comply with tax and legal obligations.`
        : `Conservaremos tus datos personales únicamente durante el tiempo necesario para cumplir las finalidades descritas, atender reservaciones y observar obligaciones fiscales y legales.`,
    },
    {
      heading: isEn ? "Section 8. Information Security" : "Sección 8. Seguridad de la información",
      content: isEn
        ? `We apply reasonable administrative, technical, and physical safeguards to protect your personal data against loss, misuse, alteration, or unauthorized access.`
        : `Implementamos medidas administrativas, técnicas y físicas razonables para resguardar tus datos personales frente a pérdida, alteración, daño o acceso no autorizado.`,
    },
    {
      heading: isEn ? "Section 9. ARCO Rights" : "Sección 9. Derechos ARCO",
      content: isEn
        ? `You may exercise your rights of access, rectification, cancellation, and opposition (ARCO) by writing to cuentanos@reservaviajes.com.mx with the subject "Data Protection". We will respond within a maximum of 20 business days.`
        : `Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO) enviando un correo a cuentanos@reservaviajes.com.mx con el asunto “Protección de Datos”. Te daremos respuesta en un plazo máximo de 20 días hábiles.`,
    },
    {
      heading: isEn ? "Section 10. Updates to This Notice" : "Sección 10. Modificaciones al aviso",
      content: isEn
        ? `We may update this Privacy Notice in response to legal, operational, or commercial changes. The latest version will always be published at https://reservaviajes.com.mx.`
        : `Podremos actualizar este Aviso de Privacidad ante cambios legales, operativos o comerciales. La versión vigente estará publicada en https://reservaviajes.com.mx.`,
    },
  ];

  return (
    <LegalPage
      title={isEn ? "Privacy Notice" : "Aviso de Privacidad"}
      sections={sections}
    />
  );
}
