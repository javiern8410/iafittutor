import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendFitnessPlanEmail(userEmail: string, signedPdfUrl: string) {
  try {
    console.log("Sending email to:", userEmail);

    const { error } = await resend.emails.send({
      from: "AIFitTutor Team <info@aifittutor.com>",
      to: [userEmail],
      subject: "¡Tu revolución empieza hoy! Aquí está tu plan personalizado de 30 días 💥",
      html: `
        <div style="font-family: sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h1 style="color: #10b981; font-weight: 800; text-align: center;">El plan que cambiará tu vida está listo</h1>
          
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop" style="width: 100%; border-radius: 12px; margin-bottom: 20px;" alt="Fitness Transformation" />
          
          <p style="font-size: 16px; line-height: 1.6;">Atleta,</p>
          <p style="font-size: 16px; line-height: 1.6;">Nuestra inteligencia artificial, programada con los últimos descubrimientos en biomecánica clínica y nutrición, acaba de compilar tu hoja de ruta exacta de 30 días.</p>
          
          <p style="font-size: 16px; line-height: 1.6; font-weight: bold; background-color: #f1f5f9; padding: 15px; border-left: 4px solid #10b981;">
            🚨 Importante: Este enlace de descarga directo caducará en exactamente 24 horas por motivos de seguridad y derechos de uso.
          </p>

          <div style="text-align: center; margin: 40px 0;">
            <a href="${signedPdfUrl}" style="background-color: #10b981; color: #020617; text-decoration: none; padding: 18px 36px; border-radius: 50px; font-weight: bold; font-size: 18px; display: inline-block;">
              Descargar Mi Plan PDF
            </a>
          </div>

          <p style="font-size: 14px; color: #64748b; line-height: 1.5; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            En caso de problemas, responde a este correo. Nos vemos del otro lado.<br/><br/>
            <strong>— El Equipo de AIFitTutor</strong>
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
