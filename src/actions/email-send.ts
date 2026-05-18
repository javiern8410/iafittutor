import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_CONTENT: Record<string, {
  subject: string;
  greeting: string;
  body: string;
  warning: string;
  cta: string;
  footer: string;
  signature: string;
  alt: string;
}> = {
  es: {
    subject: "¡Tu revolución empieza hoy! Aquí está tu plan personalizado de 30 días 💥",
    greeting: "Atleta,",
    body: "Nuestra inteligencia artificial, programada con los últimos descubrimientos en biomecánica clínica y nutrición, acaba de compilar tu hoja de ruta exacta de 30 días.",
    warning: "🚨 Importante: Este enlace de descarga directo caducará en exactamente 24 horas por motivos de seguridad y derechos de uso.",
    cta: "Descargar Mi Plan PDF",
    footer: "En caso de problemas, responde a este correo. Nos vemos del otro lado.",
    signature: "— El Equipo de AIFitTutor",
    alt: "Transformación Fitness",
  },
  en: {
    subject: "Your revolution starts today! Here is your personalised 30-day plan 💥",
    greeting: "Athlete,",
    body: "Our artificial intelligence, programmed with the latest breakthroughs in clinical biomechanics and nutrition, has just compiled your exact 30-day roadmap.",
    warning: "🚨 Important: This direct download link will expire in exactly 24 hours for security and usage rights reasons.",
    cta: "Download My Plan PDF",
    footer: "If you have any issues, reply to this email. See you on the other side.",
    signature: "— The AIFitTutor Team",
    alt: "Fitness Transformation",
  },
};

export async function sendFitnessPlanEmail(userEmail: string, signedPdfUrl: string, locale: string = "es") {
  const labels = EMAIL_CONTENT[locale === "en" ? "en" : "es"];

  try {
    console.log("Sending email to:", userEmail, `[locale: ${locale}]`);

    const { error } = await resend.emails.send({
      from: "AIFitTutor Team <info@aifittutor.com>",
      to: [userEmail],
      subject: labels.subject,
      html: `
        <div style="font-family: sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #10b981; font-weight: 800; text-align: center;">${labels.subject.split("💥")[0].trim()}</h1>
          
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" style="width: 100%; border-radius: 12px; margin-bottom: 20px;" alt="${labels.alt}" />
          
          <p style="font-size: 16px; line-height: 1.6;">${labels.greeting}</p>
          <p style="font-size: 16px; line-height: 1.6;">${labels.body}</p>
          
          <p style="font-size: 16px; line-height: 1.6; font-weight: bold; background-color: #f1f5f9; padding: 15px; border-left: 4px solid #10b981;">
            ${labels.warning}
          </p>

          <div style="text-align: center; margin: 40px 0;">
            <a href="${signedPdfUrl}" style="background-color: #10b981; color: #020617; text-decoration: none; padding: 18px 36px; border-radius: 50px; font-weight: bold; font-size: 18px; display: inline-block;">
              ${labels.cta}
            </a>
          </div>

          <p style="font-size: 14px; color: #64748b; line-height: 1.5; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            ${labels.footer}<br/><br/>
            <strong>${labels.signature}</strong>
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      throw error;
    }

    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}
