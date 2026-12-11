import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'Reserva Viajes <cuentanos@reservaviajes.com.mx>';
const ADMIN_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || 'cuentanos@reservaviajes.com.mx';

// Paleta "Turquesa Caribe & Azul Marino" — Reserva Viajes
const bgGlacier = '#F7FAFA';
const cardWhite = '#FFFFFF';
const textMarine = '#0F2933';
const textMuted = '#566E76';
const borderWater = '#D6E6E8';
const primaryTurquoise = '#0D9488';
const secondaryWater = '#E0F2F1';
const secondaryText = '#115E59';

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("[RESEND ERROR]: Falta RESEND_API_KEY en .env");
      return NextResponse.json({ success: false, error: "RESEND_API_KEY no configurada" }, { status: 500 });
    }

    const {
      type,
      locale,
      email,
      phone,
      customerName,
      destination,
      budget,
      startDate,
      travelers,
      message
    } = await req.json();

    const currentLocale = String(locale || 'es').toLowerCase();
    const isEnglish = currentLocale.startsWith('en');

    let subjectClient = "";
    let subjectAdmin = "";
    let titleClient = "";
    let textClient = "";

    if (type === 'QUOTE') {
      subjectClient = isEnglish
        ? "Quote Request Received - Reserva Viajes"
        : "Solicitud Recibida - Reserva Viajes";
      subjectAdmin = `[RESERVA VIAJES - COTIZACIÓN] ${destination || 'Destino Abierto'} - ${customerName}`;
      titleClient = isEnglish ? "TAILORED TRIP REQUEST" : "SOLICITUD DE COTIZACIÓN";
      textClient = isEnglish
        ? "We received your travel details. Our team will prepare a clear, tailored itinerary and get back to you within 24 hours."
        : "Recibimos los detalles de tu viaje. Nuestro equipo armará una propuesta clara y a tu medida para responderte en menos de 24 horas.";
    } else {
      subjectClient = isEnglish
        ? "Message Received - Reserva Viajes"
        : "Mensaje Recibido - Reserva Viajes";
      subjectAdmin = `[RESERVA VIAJES - CONTACTO] ${customerName}`;
      titleClient = isEnglish ? "MESSAGE RECEIVED" : "MENSAJE RECIBIDO";
      textClient = isEnglish
        ? "Thank you for reaching out. A travel specialist from our team will reply shortly."
        : "Gracias por escribirnos. Un integrante de nuestro equipo responderá tu mensaje muy pronto.";
    }

    const htmlClient = `
      <div style="background-color: ${bgGlacier}; padding: 40px 16px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: ${textMarine};">
        <div style="max-width: 600px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWater}; border-radius: 20px; overflow: hidden;">
          <div style="padding: 36px 32px; text-align: center; border-bottom: 1px solid ${borderWater};">
            <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: ${textMarine}; letter-spacing: -0.5px;">
              Reserva <span style="color: ${primaryTurquoise};">Viajes</span>
            </h1>
          </div>

          <div style="padding: 36px 32px;">
            <span style="display: inline-block; background-color: ${secondaryWater}; color: ${secondaryText}; font-size: 11px; font-weight: 700; letter-spacing: 1px; padding: 6px 14px; border-radius: 999px; margin-bottom: 20px;">
              ${titleClient}
            </span>

            <h2 style="margin: 0 0 12px; font-size: 24px; font-weight: 700; color: ${textMarine};">
              ${isEnglish ? 'Hello' : 'Hola'} ${customerName},
            </h2>
            <p style="font-size: 15px; line-height: 1.7; color: ${textMuted}; margin: 0 0 28px;">
              ${textClient}
            </p>

            <div style="background-color: ${bgGlacier}; border: 1px solid ${borderWater}; border-radius: 14px; padding: 22px 24px;">
              <h3 style="margin: 0 0 12px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: ${primaryTurquoise};">
                ${isEnglish ? "Summary of your request" : "Resumen de tu solicitud"}
              </h3>
              ${destination ? `<p style="margin: 5px 0; font-size: 13px; color: ${textMarine};"><strong>${isEnglish ? "Destination:" : "Destino:"}</strong> ${destination}</p>` : ''}
              ${startDate ? `<p style="margin: 5px 0; font-size: 13px; color: ${textMarine};"><strong>${isEnglish ? "Date:" : "Fecha:"}</strong> ${startDate}</p>` : ''}
              ${travelers ? `<p style="margin: 5px 0; font-size: 13px; color: ${textMarine};"><strong>${isEnglish ? "Travelers:" : "Viajeros:"}</strong> ${travelers}</p>` : ''}
              ${budget ? `<p style="margin: 5px 0; font-size: 13px; color: ${textMarine};"><strong>${isEnglish ? "Estimated budget:" : "Presupuesto estimado:"}</strong> ${budget}</p>` : ''}
              <p style="margin: 12px 0 0; font-size: 13px; color: ${textMuted}; font-style: italic;">"${message}"</p>
            </div>
          </div>

          <div style="padding: 20px 32px; text-align: center; background-color: ${bgGlacier}; border-top: 1px solid ${borderWater};">
            <p style="margin: 0; font-size: 12px; color: ${textMuted};">
              © ${new Date().getFullYear()} Reserva Viajes · cuentanos@reservaviajes.com.mx
            </p>
          </div>
        </div>
      </div>
    `;

    // Correo al cliente
    const { error: clientError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [email],
      subject: subjectClient,
      html: htmlClient,
    });
    if (clientError) {
      console.error("[RESEND SEND CLIENT ERROR]:", clientError);
      return NextResponse.json({ success: false, error: clientError.message }, { status: 500 });
    }

    // Correo interno al admin
    const htmlAdmin = `
      <div style="font-family: Arial, sans-serif; background-color: ${bgGlacier}; color: ${textMarine}; padding: 32px;">
        <div style="max-width: 560px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWater}; border-radius: 16px; padding: 28px;">
          <span style="display: inline-block; background-color: ${primaryTurquoise}; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 12px; border-radius: 999px; margin-bottom: 16px;">
            RESERVA VIAJES · ${type === 'QUOTE' ? 'COTIZACIÓN' : 'CONTACTO'}
          </span>
          <h2 style="margin: 0 0 16px; font-size: 20px; color: ${textMarine};">Nueva solicitud recibida</h2>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Cliente:</strong> ${customerName}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Email:</strong> ${email}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Teléfono:</strong> ${phone}</p>
          ${type === 'QUOTE' ? `
            <p style="margin: 6px 0; font-size: 14px;"><strong>Destino:</strong> ${destination}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Fecha:</strong> ${startDate}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Viajeros:</strong> ${travelers}</p>
            <p style="margin: 6px 0; font-size: 14px;"><strong>Presupuesto:</strong> ${budget}</p>
          ` : ''}
          <hr style="border: none; border-top: 1px solid ${borderWater}; margin: 20px 0;"/>
          <p style="margin: 0 0 6px; font-size: 13px; font-weight: bold;">Mensaje:</p>
          <p style="margin: 0; font-size: 14px; color: ${textMuted};">${message}</p>
        </div>
      </div>
    `;

    const { error: adminError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      subject: subjectAdmin,
      html: htmlAdmin,
    });
    if (adminError) {
      console.error("[RESEND SEND ADMIN ERROR]:", adminError);
      return NextResponse.json({ success: false, error: adminError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Error enviando correo";
    console.error("[RESEND CATCH ERROR]:", errorMessage);
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
