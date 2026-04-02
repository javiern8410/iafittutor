import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TrackedWizardLink } from "@/components/common/TrackedWizardLink";

export function HeroSection() {
  return (
    <section className="w-full pt-32 pb-32 md:pt-40 md:pb-56 relative overflow-hidden flex flex-col items-center justify-center bg-[#6D68F6]">
      {/* Animated Ambient Orbs (Flares) */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-[#423db8]/60 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] sm:w-[700px] sm:h-[700px] bg-[#FFA32A]/30 rounded-full blur-[140px] mix-blend-screen pointer-events-none animate-pulse duration-[12000ms]" />

      <div className="container px-4 md:px-6 relative z-10 text-center mx-auto max-w-5xl">
        <div className="flex flex-col items-center mt-10">
          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-sm md:text-base font-bold text-white backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.1)] mb-10">
            <span className="flex h-3 w-3 rounded-full bg-[#FFA32A] mr-3 shadow-[0_0_15px_rgba(255,163,42,1)] animate-ping"></span>
            Tu entrenador virtual inteligente
          </div>

          <h1 className="text-[3.5rem] leading-[1.05] sm:text-7xl font-black tracking-tighter md:text-8xl lg:text-[6rem] text-white pb-4 drop-shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
            Diseña tu <br className="hidden sm:block" /> cuerpo ideal en <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA32A] to-amber-300 drop-shadow-none">30 días</span>.
          </h1>

          <p className="mx-auto max-w-3xl text-indigo-100/90 text-xl md:text-2xl leading-relaxed font-medium drop-shadow-md mt-6 mb-12">
            Un plan estratégico de recomposición corporal al milímetro. Basado cien por ciento en ciencia y ejecutado al instante por Inteligencia Artificial.
          </p>

          <div className="relative">
            {/* Glowing backdrop for the main button CTA */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-24 bg-[#FFA32A]/50 blur-3xl rounded-full z-0 pointer-events-none" />

            <TrackedWizardLink location="hero" className="relative z-10 block">
              <Button className="bg-[#FFA32A] hover:bg-amber-400 text-slate-900 font-black h-20 px-8 sm:px-14 text-xl sm:text-2xl rounded-[2rem] shadow-[0_20px_50px_rgba(255,163,42,0.5)] ring-4 ring-[#FFA32A]/20 transition-all transform hover:-translate-y-2 hover:scale-[1.02] group overflow-hidden">
                <span className="relative z-10 flex items-center">
                  Diagnóstico Gratuito
                  <ArrowRight className="ml-3 h-8 w-8 group-hover:translate-x-2 transition-transform" />
                </span>
                {/* Reflection sweep effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-[shimmer_1.5s_infinite]" />
              </Button>
            </TrackedWizardLink>

            {/* Social Proof floating below */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 opacity-90">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-4 border-[#6D68F6] bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Felix')] bg-white bg-cover" />
                <div className="w-12 h-12 rounded-full border-4 border-[#6D68F6] bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka')] bg-emerald-100 bg-cover" />
                <div className="w-12 h-12 rounded-full border-4 border-[#6D68F6] bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Jocelyn')] bg-indigo-100 bg-cover" />
                <div className="w-12 h-12 rounded-full border-4 border-[#6D68F6] bg-[url('https://api.dicebear.com/7.x/avataaars/svg?seed=Chase')] bg-orange-100 bg-cover" />
              </div>
              <div className="text-left flex flex-col justify-center">
                <div className="flex items-center gap-1 text-amber-300 drop-shadow-md">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <p className="text-sm text-indigo-100 font-bold mt-1 tracking-wide shadow-black drop-shadow-md">Más de +5,000 transformaciones logradas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic Bottom Wave Divider separating purple hero from white content */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg className="relative block w-[calc(100%+1.3px)] h-[30px] sm:h-[60px] lg:h-[80px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="fill-white"></path>
        </svg>
      </div>
    </section>
  );
}
