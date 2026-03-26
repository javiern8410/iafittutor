import Link from "next/link";
import { ArrowLeft, FileText, ShieldAlert, CreditCard, Scale, HelpCircle, Copyright } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500/30 relative">

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-[#6D68F6]/15 rounded-full blur-[120px]" />
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10 lg:py-20 relative z-10">

        {/* Header */}
        <div className="mb-16">
          <Link href="/">
            <Button variant="ghost" className="text-slate-400 hover:bg-white/10 hover:text-white mb-8 group pl-0 px-4">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> Volver al Inicio
            </Button>
          </Link>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
            Términos y <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA32A] to-amber-300">Condiciones.</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium">Última actualización: 26 de marzo de 2026</p>
        </div>

        {/* Content Sections */}
        <div className="glass-panel space-y-12 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl">

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <FileText className="h-6 w-6 text-[#FFA32A]" />
              <h2 className="text-2xl font-black tracking-tight">1. Aceptación de los Términos</h2>
            </div>
            <p>
              Al acceder y utilizar AIFitTutor, aceptas estar legalmente vinculado por estos Términos y Condiciones. Si no estás de acuerdo con alguna parte, no debes utilizar nuestros servicios de generación de planes de fitness.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <ShieldAlert className="h-6 w-6 text-rose-500" />
              <h2 className="text-2xl font-black tracking-tight">2. Naturaleza del Servicio e IA</h2>
            </div>
            <p>
              AIFitTutor utiliza modelos de Inteligencia Artificial para generar recomendaciones de entrenamiento y nutrición basadas en los datos que tú proporcionas.
            </p>
            <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl">
              <p className="text-slate-200 font-bold mb-2 italic">Descargo de Responsabilidad:</p>
              <p className="text-sm">
                La IA puede cometer errores o proporcionar información imprecisa. Las recomendaciones no sustituyen el juicio de un entrenador certificado o un profesional médico. El uso de los planes es bajo tu propio riesgo y responsabilidad.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <CreditCard className="h-6 w-6 text-emerald-400" />
              <h2 className="text-2xl font-black tracking-tight">3. Pagos y Política de Reembolsos</h2>
            </div>
            <p>
              El pago por el "Master Plan" es de 3.99€ (o el importe vigente) por cada generación de plan.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Debido a que el servicio consiste en un <strong className="text-slate-200">producto digital de consumo inmediato e irrevocable</strong>, no se realizarán reembolsos una vez que la IA haya comenzado el proceso de generación del plan.</li>
              <li>Si experimentas un error técnico que impida la descarga del PDF tras el pago, contáctanos para enviártelo manualmente.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Copyright className="h-6 w-6 text-indigo-400" />
              <h2 className="text-2xl font-black tracking-tight">4. Propiedad Intelectual</h2>
            </div>
            <p>
              El diseño del sitio, el branding y el formato de los planes generados son propiedad exclusiva de AIFitTutor. Se concede al usuario una licencia limitada para uso personal y no comercial de sus propios planes generados.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Scale className="h-6 w-6 text-amber-400" />
              <h2 className="text-2xl font-black tracking-tight">5. Limitación de Responsabilidad</h2>
            </div>
            <p>
              AIFitTutor no se hace responsable de lesiones, daños físicos o falta de resultados derivados del seguimiento de los planes. Cada cuerpo es único y los resultados dependen de factores externos como la técnica, constancia y condiciones genéticas.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <HelpCircle className="h-6 w-6 text-slate-400" />
              <h2 className="text-2xl font-black tracking-tight">6. Modificaciones</h2>
            </div>
            <p>
              Nos reservamos el derecho de modificar estos términos en cualquier momento. La continuación del uso del sitio tras dichos cambios constituye tu aceptación de los nuevos términos.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="mt-16 text-center text-slate-500 text-sm flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white underline underline-offset-4">Política de Privacidad</Link>
          </div>
          <div>
            <p>© 2026 AIFitTutor. Todos los derechos reservados.</p>
            <p className="mt-2">Soporte: master@aifittutor.com</p>
          </div>
        </div>

      </div>
    </div>
  );
}
