import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { CartItem } from '@/lib/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Credenciales de Etomin
const ETOMIN_EMAIL = process.env.ETOMIN_EMAIL;
const ETOMIN_PASSWORD = process.env.ETOMIN_PASSWORD;
const ETOMIN_API_URL = 'https://pagos.etomin.com/api/v1';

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

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0 }).format(price);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      locale,
      brand,
      contactInfo,
      billingInfo,
      orderNotes,
      cart,
      cardInfo,
      formattedTotal,
      manualFolioData
    } = body;

    if (!ETOMIN_EMAIL || !ETOMIN_PASSWORD) {
      throw new Error("Credenciales de Etomin no configuradas.");
    }

    const activeBrand = brand || 'reserva_viajes';
    const tempReferenceId = `RV-${Date.now()}`;
    const clientIp = req.headers.get('x-forwarded-for') || '127.0.0.1';

    // 1. AUTENTICACIÓN (ETOMIN)
    const authParams = new URLSearchParams();
    authParams.append('email', ETOMIN_EMAIL);
    authParams.append('password', ETOMIN_PASSWORD);

    const authRes = await fetch(`${ETOMIN_API_URL}/signin`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: authParams.toString()
    });

    const authData = await authRes.json();
    if (!authData.authToken) throw new Error("Credenciales de Etomin incorrectas.");
    const authToken = authData.authToken;

    // 2. TOKENIZACIÓN (ETOMIN)
    const [expMonth, expYear] = cardInfo.expiry.split('/');
    const tokenizerPayload = {
      cardData: {
        cardNumber: cardInfo.number.replace(/\s/g, ''),
        cardholderName: cardInfo.name,
        expirationMonth: expMonth.trim(),
        expirationYear: expYear.trim(),
      }
    };

    const tokenRes = await fetch(`${ETOMIN_API_URL}/card/tokenizer`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}`, 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(tokenizerPayload)
    });

    const tokenData = await tokenRes.json();
    if (!tokenData.cardNumberToken) throw new Error("Tarjeta rechazada o tokenización fallida.");
    const cardToken = tokenData.cardNumberToken;

    // 3. VENTA (ETOMIN)
    const etominItems = manualFolioData
      ? [{ title: `Folio: ${manualFolioData.folio}`, amount: manualFolioData.amount, quantity: 1, id: manualFolioData.folio }]
      : cart.items.map((item: CartItem) => ({
          title: item.experience.title.substring(0, 50),
          amount: Number(item.pricePerPerson),
          quantity: Number(item.people),
          id: String(item.activityId),
        }));

    const finalAmountToCharge = manualFolioData ? manualFolioData.amount : cart.total;

    const salePayload = {
      amount: Number(finalAmountToCharge.toFixed(2)),
      currency: 484,
      reference: tempReferenceId,
      customerInformation: {
        firstName: contactInfo.firstName,
        lastName: contactInfo.lastName || 'SD',
        middleName: '',
        email: contactInfo.email,
        phone1: contactInfo.phone,
        city: billingInfo.localidad || 'CDMX',
        address1: billingInfo.direccion || 'SD',
        postalCode: billingInfo.codigo_postal || '00000',
        state: billingInfo.estado || 'CDMX',
        country: 'MX',
        ip: clientIp
      },
      cardData: { cardNumberToken: cardToken, cvv: cardInfo.cvv },
      items: etominItems,
      redirectUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://reservaviajes.com.mx'}`
    };

    const saleRes = await fetch(`${ETOMIN_API_URL}/sale`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${authToken}`, 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(salePayload)
    });

    const saleData = await saleRes.json();

    if (saleData.status !== 'APPROVED' && saleData.status !== 'PENDING') {
      throw new Error(`Pago declinado: ${saleData.message || saleData.responseCode || 'Rechazado'}`);
    }

    // 4. GUARDAR EN BD (Multi-marca con columna `brand`)
    const { data: customer } = await supabase.from('customers_rutae').upsert({
      first_name: contactInfo.firstName,
      last_name: contactInfo.lastName,
      email: contactInfo.email,
      phone: contactInfo.phone
    }, { onConflict: 'email' }).select().single();

    const { data: booking } = await supabase.from('bookings_rutae').insert({
      brand: activeBrand,
      customer_id: customer?.id,
      session_id: manualFolioData ? manualFolioData.folio : null,
      total_amount: finalAmountToCharge,
      payment_status: 'paid',
      transaction_id: saleData.transactionId || saleData.authorizationNumber || tempReferenceId,
      payment_provider: 'etomin',
      payment_date: new Date().toISOString(),
      pais: billingInfo.pais,
      direccion: billingInfo.direccion,
      localidad: billingInfo.localidad,
      estado: billingInfo.estado,
      codigo_postal: billingInfo.codigo_postal,
      order_notes: orderNotes || null
    }).select().single();

    if (cart.items.length > 0 && booking) {
      const validBookingItems = cart.items
        .filter((item: CartItem) => item.activityId > 0)
        .map((item: CartItem) => ({
          booking_id: booking.id,
          activity_id: item.activityId,
          scheduled_date: item.date,
          pax_qty: item.people,
          unit_price: item.pricePerPerson,
          custom_destination: item.experience.plan_type === 'PERSONALIZADA' ? item.experience.destination : null
        }));
      if (validBookingItems.length > 0) await supabase.from('booking_items_rutae').insert(validBookingItems);
    }

    // 5. CORREOS RESERVA VIAJES (Verificando { error } del SDK de Resend)
    const currentLocale = String(locale || 'es').toLowerCase();
    const isEnglish = currentLocale.startsWith('en');

    const subjectClient = isEnglish
      ? `Reservation Confirmed - Reserva Viajes`
      : `Reserva Confirmada - Reserva Viajes`;
    const confirmationBadge = isEnglish ? `RESERVATION CONFIRMED` : `RESERVA CONFIRMADA`;
    const confirmationText = isEnglish
      ? "Your payment has been processed securely. Our local team will contact you shortly with your full itinerary and meeting instructions."
      : "Tu pago se procesó de forma segura. Muy pronto nuestro equipo se pondrá en contacto contigo para enviarte tu itinerario y punto de encuentro.";

    const htmlClient = `
      <div style="background-color: ${bgGlacier}; padding: 40px 16px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: ${textMarine};">
        <div style="max-width: 600px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWater}; border-radius: 20px; overflow: hidden;">
          <div style="padding: 36px 32px; text-align: center; border-bottom: 1px solid ${borderWater};">
            <h1 style="margin: 0; font-size: 28px; font-weight: 700; color: ${textMarine}; letter-spacing: -0.5px;">
              Reserva <span style="color: ${primaryTurquoise};">Viajes</span>
            </h1>
            <p style="margin: 8px 0 0; font-size: 12px; color: ${textMuted};">
              reservaviajes.com.mx
            </p>
          </div>

          <div style="padding: 36px 32px;">
            <span style="display: inline-block; background-color: ${secondaryWater}; color: ${secondaryText}; font-size: 11px; font-weight: 700; letter-spacing: 1px; padding: 6px 14px; border-radius: 999px; margin-bottom: 20px;">
              ${confirmationBadge}
            </span>

            <h2 style="margin: 0 0 12px; font-size: 24px; font-weight: 700; color: ${textMarine};">
              ${isEnglish ? 'Hello' : 'Hola'} ${contactInfo.firstName},
            </h2>
            <p style="font-size: 15px; line-height: 1.7; color: ${textMuted}; margin: 0 0 28px;">
              ${confirmationText}
            </p>

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tbody>
                ${!manualFolioData ? cart.items.map((item: CartItem) => `
                  <tr style="border-bottom: 1px solid ${borderWater};">
                    <td style="padding: 16px 0;">
                      <p style="margin: 0; font-weight: 700; font-size: 15px; color: ${textMarine};">${item.experience.title}</p>
                      <p style="margin: 6px 0 0; font-size: 12px; color: ${textMuted};">📅 ${item.date} &nbsp;·&nbsp; 👤 ${item.people} ${isEnglish ? 'travelers' : 'viajeros'}</p>
                    </td>
                    <td style="padding: 16px 0; text-align: right; font-weight: 700; font-size: 15px; color: ${textMarine}; white-space: nowrap;">
                      ${formatPrice(item.totalPrice)}
                    </td>
                  </tr>
                `).join('') : `
                  <tr style="border-bottom: 1px solid ${borderWater};">
                    <td style="padding: 16px 0;">
                      <p style="margin: 0; font-weight: 700; font-size: 15px; color: ${textMarine};">${isEnglish ? "Tailored Trip" : "Viaje a la Medida"}</p>
                      <p style="margin: 6px 0 0; font-size: 12px; color: ${textMuted};">Folio: ${manualFolioData.folio}</p>
                    </td>
                    <td style="padding: 16px 0; text-align: right; font-weight: 700; font-size: 15px; color: ${textMarine}; white-space: nowrap;">
                      ${formatPrice(manualFolioData.amount)}
                    </td>
                  </tr>
                `}
              </tbody>
            </table>

            <div style="background-color: ${bgGlacier}; border-radius: 14px; padding: 20px 24px; text-align: right; margin-bottom: 28px;">
              <span style="font-size: 12px; font-weight: 600; color: ${textMuted}; display: block; margin-bottom: 4px;">
                ${isEnglish ? "Total Paid (VAT included)" : "Total Pagado (IVA incluido)"}
              </span>
              <span style="font-size: 30px; font-weight: 700; color: ${textMarine};">
                ${formattedTotal}
              </span>
            </div>

            <div style="border-top: 1px solid ${borderWater}; padding-top: 20px;">
              <h3 style="margin: 0 0 10px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: ${textMuted};">
                ${isEnglish ? "Billing & Contact Details" : "Datos de contacto y facturación"}
              </h3>
              <p style="margin: 4px 0; font-size: 13px; color: ${textMarine};">${contactInfo.email} &nbsp;|&nbsp; ${contactInfo.phone}</p>
              <p style="margin: 4px 0; font-size: 13px; color: ${textMuted};">${billingInfo.direccion}, ${billingInfo.localidad}, ${billingInfo.codigo_postal}</p>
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

    const { error: clientMailError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [contactInfo.email],
      subject: subjectClient,
      html: htmlClient,
    });
    if (clientMailError) {
      console.error("[RESEND CHECKOUT CLIENT ERROR]:", clientMailError);
    }

    const htmlInternal = `
      <div style="font-family: Arial, sans-serif; background-color: ${bgGlacier}; color: ${textMarine}; padding: 32px;">
        <div style="max-width: 560px; margin: 0 auto; background-color: ${cardWhite}; border: 1px solid ${borderWater}; border-radius: 16px; padding: 28px;">
          <span style="display: inline-block; background-color: ${primaryTurquoise}; color: #ffffff; font-size: 11px; font-weight: bold; padding: 4px 12px; border-radius: 999px; margin-bottom: 16px;">
            RESERVA VIAJES · ETOMIN
          </span>
          <h2 style="margin: 0 0 8px; font-size: 22px; color: ${textMarine};">Nueva reserva pagada: ${formattedTotal}</h2>
          <p style="color: ${textMuted}; font-size: 13px; margin: 0 0 20px;">
            ID Transacción: ${saleData.transactionId || saleData.authorizationNumber}
          </p>
          <hr style="border: none; border-top: 1px solid ${borderWater}; margin: 20px 0;"/>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Cliente:</strong> ${contactInfo.firstName} ${contactInfo.lastName}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Contacto:</strong> ${contactInfo.email} | ${contactInfo.phone}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Notas:</strong> ${orderNotes || 'Ninguna'}</p>
        </div>
      </div>
    `;

    const { error: adminMailError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [ADMIN_EMAIL],
      subject: `[RESERVA VIAJES - RESERVA PAGADA] ${formattedTotal} - ${contactInfo.firstName}`,
      html: htmlInternal,
    });
    if (adminMailError) {
      console.error("[RESEND CHECKOUT ADMIN ERROR]:", adminMailError);
    }

    return NextResponse.json({
      success: true,
      bookingId: booking?.id,
      emailWarning: clientMailError || adminMailError ? "Pago aprobado, revisa logs de Resend." : null
    });

  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Error interno del servidor";
    return NextResponse.json({ success: false, message: errorMessage }, { status: 400 });
  }
}
