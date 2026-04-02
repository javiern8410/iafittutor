import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackedWizardLink } from "@/components/common/TrackedWizardLink";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full py-32 bg-slate-50 relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl text-center relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 mb-20 drop-shadow-sm">
          Transformar tu cuerpo en 3 pasos.
        </h2>

        <div className="grid md:grid-cols-3 gap-12 relative mt-16">
          {/* Connecting line, glowing orange underneath */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[6px] bg-gradient-to-r from-white via-[#FFA32A] to-white z-0 rounded-full shadow-[0_0_15px_rgba(255,163,42,0.5)]"></div>

          <div className="relative z-10 flex flex-col items-center group">
            <div className="w-24 h-24 rounded-[2rem] bg-white border-4 border-[#FFA32A] flex items-center justify-center text-[#FFA32A] text-4xl font-black mb-8 shadow-xl -rotate-6 group-hover:rotate-0 transition-all duration-500 group-hover:bg-[#FFA32A] group-hover:text-white">1</div>
            <h3 className="text-3xl font-extrabold text-slate-800 mb-4">El Análisis</h3>
            <p className="text-slate-500 text-center text-lg px-4 leading-relaxed font-medium">Sumérgete en nuestro wizard arquitectónico online. Menos de 3 minutos para modelar tu físico.</p>
          </div>

          <div className="relative z-10 flex flex-col items-center group">
            <div className="w-24 h-24 rounded-[2rem] bg-white border-4 border-[#FFA32A] flex items-center justify-center text-[#FFA32A] text-4xl font-black mb-8 shadow-xl rotate-6 group-hover:rotate-0 transition-all duration-500 group-hover:bg-[#FFA32A] group-hover:text-white">2</div>
            <h3 className="text-3xl font-extrabold text-slate-800 mb-4">El Cálculo IA</h3>
            <p className="text-slate-500 text-center text-lg px-4 leading-relaxed font-medium">La red neuronal procesa y redacta el volumen exacto de entrenamiento basado en tu perfil biológico.</p>
          </div>

          <div className="relative z-10 flex flex-col items-center group">
            <div className="w-24 h-24 rounded-[2rem] bg-white border-4 border-[#FFA32A] flex items-center justify-center text-[#FFA32A] text-4xl font-black mb-8 shadow-xl -rotate-6 group-hover:rotate-0 transition-all duration-500 group-hover:bg-[#FFA32A] group-hover:text-white">3</div>
            <h3 className="text-3xl font-extrabold text-slate-800 mb-4">La Ejecución</h3>
            <p className="text-slate-500 text-center text-lg px-4 leading-relaxed font-medium">Recibe y descarga instantáneamente el PDF Interactivo listo para que lo uses en el gimnasio hoy mismo.</p>
          </div>
        </div>

        <div className="mt-20 md:mt-28 relative flex justify-center w-full px-2 sm:px-0">
          {/* Flare behind button */}
          <div className="absolute inset-0 bg-[#6D68F6]/40 blur-3xl transform scale-150 z-0 hidden sm:block"></div>
          <TrackedWizardLink location="how_it_works" className="relative z-10 block w-full sm:w-auto">
            <Button className="w-full bg-[#6D68F6] text-white hover:bg-[#5B55E2] font-black h-auto py-5 sm:py-0 sm:h-20 lg:h-24 px-6 sm:px-10 lg:px-14 text-lg sm:text-2xl lg:text-3xl rounded-2xl sm:rounded-[2rem] lg:rounded-[2.5rem] shadow-[0_20px_50px_rgba(109,104,246,0.5)] transition-all transform sm:hover:-translate-y-2 group flex items-center justify-center">
              <span className="text-center sm:text-left">Iniciar mi Transformación</span>
              <ChevronRight className="ml-2 sm:ml-4 h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-white/50 group-hover:text-white group-hover:translate-x-3 transition-all shrink-0" />
            </Button>
          </TrackedWizardLink>
        </div>
      </div>
    </section>
  );
}
