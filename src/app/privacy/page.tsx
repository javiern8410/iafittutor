import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, HeartPulse, Scale, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-indigo-500/30 relative">

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6D68F6]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px]" />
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
            Política de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D68F6] to-indigo-400">Privacidad.</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium">Última actualización: 26 de marzo de 2026</p>
        </div>

        {/* Content Sections */}
        <div className="glass-panel space-y-12 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-3xl">

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Shield className="h-6 w-6 text-[#6D68F6]" />
              <h2 className="text-2xl font-black tracking-tight">1. Compromiso de Transparencia</h2>
            </div>
            <p>
              En AIFitTutor, valoramos profundamente tu confianza. Esta Política de Privacidad describe cómo recopilamos, utilizamos y protegemos tu información personal y biométrica cuando utilizas nuestra plataforma de generación de planes de fitness mediante Inteligencia Artificial.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Database className="h-6 w-6 text-[#FFA32A]" />
              <h2 className="text-2xl font-black tracking-tight">2. Datos que Recopilamos</h2>
            </div>
            <p>Recopilamos información necesaria únicamente para la personalización de tu plan:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li><strong className="text-slate-200">Datos Biométricos:</strong> Edad, sexo biológico, peso, altura y descripción del tipo de cuerpo.</li>
              <li><strong className="text-slate-200">Datos de Salud:</strong> Historial de lesiones, condiciones médicas y niveles de estrés (proporcionados voluntariamente bajo tu consentimiento explícito).</li>
              <li><strong className="text-slate-200">Hábitos de Vida:</strong> Horas de sueño, nivel de actividad diaria, consumo de alcohol y preferencias alimentarias.</li>
              <li><strong className="text-slate-200">Identificación:</strong> Dirección de correo electrónico para el envío del plan y gestión de la cuenta.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Eye className="h-6 w-6 text-indigo-400" />
              <h2 className="text-2xl font-black tracking-tight">3. Cómo Utilizamos tus Datos</h2>
            </div>
            <p>Tus datos se procesan con las siguientes finalidades:</p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li>Generar un plan de entrenamiento y nutrición hiper-personalizado mediante algoritmos de IA.</li>
              <li>Procesar transacciones de pago seguras a través de Stripe.</li>
              <li>Enviar el "Master Plan" en formato PDF a tu bandeja de entrada.</li>
              <li>Mejorar continuamente la precisión de nuestras recomendaciones generales.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <HeartPulse className="h-6 w-6 text-rose-500" />
              <h2 className="text-2xl font-black tracking-tight">4. Exención de Responsabilidad Médica</h2>
            </div>
            <div className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-2xl">
              <p className="text-slate-200 font-bold mb-2">IMPORTANTE: AIFitTutor NO ES UN MÉDICO.</p>
              <p className="text-sm">
                La información proporcionada en el plan generado es meramente informativa y educativa. No constituye asesoramiento médico, diagnóstico ni tratamiento. Debes consultar con un profesional de la salud cualificado antes de iniciar cualquier programa de ejercicio intenso o cambio drástico en tu dieta, especialmente si tienes condiciones médicas preexistentes.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Lock className="h-6 w-6 text-emerald-400" />
              <h2 className="text-2xl font-black tracking-tight">5. Seguridad y Terceros</h2>
            </div>
            <p>
              No vendemos tus datos a terceros. Colaboramos con proveedores líderes que cumplen con altos estándares de seguridad:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-400">
              <li><strong className="text-slate-200">Stripe:</strong> Gestiona los pagos de forma encriptada (no almacenamos tus tarjetas).</li>
              <li><strong className="text-slate-200">Supabase:</strong> Almacena de forma segura tu perfil y planes.</li>
              <li><strong className="text-slate-200">Procesadores de IA:</strong> Analizan tus respuestas de forma anónima para estructurar el plan.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3 text-white mb-4">
              <Scale className="h-6 w-6 text-amber-400" />
              <h2 className="text-2xl font-black tracking-tight">6. Tus Derechos (RGPD)</h2>
            </div>
            <p>
              Como usuario, tienes derecho a acceder a tus datos, rectificarlos, solicitar su supresión ("derecho al olvido"), limitar su tratamiento o solicitar la portabilidad de los mismos. Puedes ejercer estos derechos contactándonos directamente.
            </p>
          </section>

        </div>

        {/* Footer info */}
        <div className="mt-16 text-center text-slate-500 text-sm flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-white underline underline-offset-4 font-medium transition-colors">Términos y Condiciones</Link>
          </div>
          <div>
            <p>© 2026 AIFitTutor. Todos los derechos reservados.</p>
            <p className="mt-2">Contacto: info@aifittutor.com</p>
          </div>
        </div>

      </div>
    </div>
  );
}
