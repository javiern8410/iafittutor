"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { processPlanGeneration } from "@/actions/generation";
import { CheckCircle2, Zap, ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Suspense } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export default function GeneratingPlanPage() {
  return (
    <Suspense fallback={<div>Cargando el generador de planes...</div>}>
      <GeneratingPlanContent />
    </Suspense>
  );
}

function GeneratingPlanContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planId = searchParams.get("plan_id");
  const sessionId = searchParams.get("session_id");

  const [status, setStatus] = useState<"loading" | "generating" | "completed" | "error">("generating");
  const [progress, setProgress] = useState(0);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    // 1. VALIDATION: Check if parameters are present and planId is a valid UUID
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    
    if (!planId || !sessionId || !uuidRegex.test(planId)) {
      // Small timeout to allow searchParams hydration in some Next.js edge cases
      const timer = setTimeout(() => {
        if (!planId || !sessionId || !uuidRegex.test(planId)) {
          toast.error("Acceso no autorizado o parámetros inválidos.");
          router.push("/");
        }
      }, 500);
      return () => clearTimeout(timer);
    }

    // 2. Start generation process
    const interval = setInterval(() => {
      setProgress(prev => (prev < 90 ? prev + Math.random() * 5 : prev));
    }, 1500);

    async function startGeneration() {
      try {
        const result = await processPlanGeneration(planId!, sessionId!);
        if (result.success) {
          setProgress(100);
          setStatus("completed");
          if (result.pdfUrl) setPdfUrl(result.pdfUrl);
          
          sendGAEvent("event", "purchase", { 
            transaction_id: sessionId!, 
            value: 3.99, 
            currency: "EUR" 
          });

          toast.success("¡Plan generado y enviado por correo!");
        }
      } catch (error) {
        console.error(error);
        setStatus("error");
        toast.error("Hubo un error al generar tu plan. Nuestro equipo ha sido notificado.");
      } finally {
        clearInterval(interval);
      }
    }

    startGeneration();

    return () => clearInterval(interval);
  }, [planId, sessionId, router]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">

      {/* Ambient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6D68F6]/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FFA32A]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10 text-center">

        {status === "generating" && (
          <div className="space-y-10 py-20">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-[#6D68F6]/30 blur-3xl rounded-full scale-150 animate-pulse" />
              <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center border-2 border-[#6D68F6] relative animate-bounce">
                <Zap className="h-12 w-12 text-[#6D68F6]" />
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black text-white tracking-tight">Estamos creando tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D68F6] to-indigo-400">Master Plan.</span></h1>
              <p className="text-slate-400 font-medium text-lg">Nuestra IA está calculando cada gramo y cada repetición para tu perfil.</p>
            </div>

            <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden border border-white/10 max-w-md mx-auto relative">
              <div
                className="h-full bg-gradient-to-r from-[#6D68F6] to-[#FFA32A] transition-all duration-700 ease-out shadow-[0_0_20px_rgba(109,104,246,0.5)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[#6D68F6] font-black text-sm tracking-widest uppercase">{Math.round(progress)}% CALCULADO</p>
          </div>
        )}

        {status === "completed" && (
          <div className="bg-slate-900/50 backdrop-blur-2xl border border-white/10 p-10 sm:p-16 rounded-[3rem] shadow-2xl space-y-8 animate-in fade-in zoom-in duration-1000">
            <div className="w-20 h-20 bg-[#FFA32A]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-[#FFA32A]" />
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl font-black text-white">¡Gracias por tu confianza!</h2>
              <p className="text-slate-300 text-lg">Tu plan personalizado de 30 días ya está listo y ha sido enviado a tu correo electrónico.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-10">
              <a href={pdfUrl || "#"} target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full h-16 bg-[#FFA32A] hover:bg-amber-400 text-slate-950 font-black rounded-2xl text-lg shadow-xl flex items-center justify-center gap-2">
                  <Download className="h-5 w-5" /> Descargar PDF
                </Button>
              </a>
              <Button onClick={() => router.push("/")} variant="outline" className="h-16 border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl flex items-center justify-center gap-2">
                Ir al Inicio <ArrowRight className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center justify-center gap-3 pt-6 text-[#6D68F6]">
              <Mail className="h-5 w-5" />
              <p className="text-sm font-black tracking-wide uppercase">Revisa tu bandeja de entrada</p>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">Nota: El enlace de descarga será válido por las próximas 24 horas.</p>
          </div>
        )}

        {status === "error" && (
          <div className="space-y-8 py-20">
            <h2 className="text-3xl font-black text-red-400">Algo no salió como esperábamos.</h2>
            <p className="text-slate-400">No te preocupes, el pago se ha procesado correctamente. Estamos intentando generar el plan manualmente y te lo enviaremos al correo en unos minutos.</p>
            <Button onClick={() => router.push("/")} className="bg-white text-slate-950 font-black h-14 px-8 rounded-xl">Volver al Inicio</Button>
          </div>
        )}

      </div>
    </div>
  );
}
