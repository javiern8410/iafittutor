import { Brain, Dumbbell, Activity } from "lucide-react";

export function SolutionSection() {
  return (
    <section id="solution" className="w-full py-32 sm:py-48 bg-[#5B55E2] relative overflow-hidden">
      {/* Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FFA32A]/20 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-indigo-800/60 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl text-center relative z-10">
        <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-2 border border-white/20 text-white font-bold tracking-widest text-sm mb-6 backdrop-blur-md uppercase">
          La Intervención IA
        </div>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-8 drop-shadow-lg">
          Conexión directa entre la Inteligencia Artificial y tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA32A] to-yellow-300">Biometría</span>.
        </h2>
        <p className="text-indigo-100 text-xl md:text-2xl mb-24 max-w-4xl mx-auto font-medium leading-relaxed drop-shadow-sm">
          Analizamos 25 variables críticas de tu perfil para estructurar y recetar el plan de 30 días más agresivo y seguro.
        </p>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 text-left">
          {/* Stacked Glass Card 1 */}
          <div className="relative group">
            <div className="absolute inset-x-6 -bottom-6 top-10 bg-[#4742BE] rounded-[3rem] z-0 transition-transform group-hover:translate-y-4 duration-500 ease-out shadow-2xl" />
            <div className="absolute inset-x-10 -bottom-10 top-10 bg-[#353194] rounded-[3rem] z-0 transition-transform group-hover:translate-y-8 duration-500 ease-out shadow-2xl opacity-50" />

            <div className="bg-white/95 backdrop-blur-3xl p-10 lg:p-12 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] relative z-10 h-full flex flex-col border border-white transition-transform group-hover:-translate-y-2 duration-500 ease-out">
              <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mb-8 border-2 border-emerald-500/20 shadow-inner">
                <Brain className="h-10 w-10 text-emerald-500" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-4 leading-tight">Hiper Personalización</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium flex-1">Procesamiento matemático de tu Tasa Metabólica, historial médico, restricciones articulares y niveles hormonales aproximados según edad.</p>
            </div>
          </div>

          {/* Stacked Glass Card 2 */}
          <div className="relative group mt-0 md:mt-12">
            <div className="absolute inset-x-6 -bottom-6 top-10 bg-[#4742BE] rounded-[3rem] z-0 transition-transform group-hover:translate-y-4 duration-500 ease-out shadow-2xl" />
            <div className="absolute inset-x-10 -bottom-10 top-10 bg-[#353194] rounded-[3rem] z-0 transition-transform group-hover:translate-y-8 duration-500 ease-out shadow-2xl opacity-50" />

            <div className="bg-white/95 backdrop-blur-3xl p-10 lg:p-12 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] relative z-10 h-full flex flex-col border border-white transition-transform group-hover:-translate-y-2 duration-500 ease-out">
              <div className="w-20 h-20 bg-[#FFA32A]/10 rounded-3xl flex items-center justify-center mb-8 border-2 border-[#FFA32A]/20 shadow-inner">
                <Dumbbell className="h-10 w-10 text-[#FFA32A]" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-4 leading-tight">Ingeniería Corporal</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium flex-1">Volumen de entrenamiento recetado al fallo muscular mediante selección algorítmica de los mejores ejercicios para tu simetría.</p>
            </div>
          </div>

          {/* Stacked Glass Card 3 */}
          <div className="relative group mt-0 md:mt-24">
            <div className="absolute inset-x-6 -bottom-6 top-10 bg-[#4742BE] rounded-[3rem] z-0 transition-transform group-hover:translate-y-4 duration-500 ease-out shadow-2xl" />
            <div className="absolute inset-x-10 -bottom-10 top-10 bg-[#353194] rounded-[3rem] z-0 transition-transform group-hover:translate-y-8 duration-500 ease-out shadow-2xl opacity-50" />

            <div className="bg-white/95 backdrop-blur-3xl p-10 lg:p-12 rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] relative z-10 h-full flex flex-col border border-white transition-transform group-hover:-translate-y-2 duration-500 ease-out">
              <div className="w-20 h-20 bg-[#6D68F6]/10 rounded-3xl flex items-center justify-center mb-8 border-2 border-[#6D68F6]/20 shadow-inner">
                <Activity className="h-10 w-10 text-[#6D68F6]" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-4 leading-tight">Nutrición Dinámica</h3>
              <p className="text-slate-500 text-lg leading-relaxed font-medium flex-1">Metabolización estructurada. Recibe conteos calóricos sin fricción y flexibilidad para seguir comiendo los alimentos que disfrutas.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
