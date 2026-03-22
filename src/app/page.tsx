import Link from "next/link";
import { ArrowRight, Activity, Brain, CheckCircle2, Dumbbell, Zap, Shield, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-emerald-500/30">
      {/* Navbar */}
      <header className="px-6 lg:px-14 h-20 flex items-center border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2 group" href="#">
          <Activity className="h-8 w-8 text-emerald-400 group-hover:rotate-12 transition-transform" />
          <span className="font-bold text-2xl tracking-tighter text-white">AIFitTutor</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-8">
          <Link className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors" href="#problem">
            El Problema
          </Link>
          <Link className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors" href="#solution">
            La Solución
          </Link>
          <Link className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors" href="#how-it-works">
            Cómo Funciona
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* 1. Hero Section (AIDA - Attention) */}
        <section className="w-full py-24 md:py-32 lg:py-40 relative overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950 z-0"></div>
          
          <div className="container px-4 md:px-6 relative z-10 text-center mx-auto max-w-5xl">
            <div className="flex flex-col items-center space-y-8">
              <div className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-300 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
                El futuro del entrenamiento personal ha llegado
              </div>
              <h1 className="text-5xl font-extrabold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 pb-2">
                Logra tu cuerpo ideal en <span className="text-emerald-400">30 días</span>.
              </h1>
              <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl leading-relaxed font-light">
                Obtén un plan de entrenamiento y nutrición 100% hiper-personalizado, generado por Inteligencia Artificial y validado por la ciencia, basado estrictamente en tu biometría, historial médico y objetivos.
              </p>
              <div className="pt-4">
                <Link href="/wizard">
                  <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold h-16 px-10 text-lg rounded-full shadow-[0_0_50px_-12px_rgba(16,185,129,0.6)] transition-all hover:scale-105 group">
                    Comenzar Test Gratuito 
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <p className="text-xs text-slate-500 mt-4 flex justify-center items-center gap-2">
                  <Shield className="w-4 h-4" /> 100% Seguro. Resultados garantizados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Problem Section (PAS - Agitate) */}
        <section id="problem" className="w-full py-24 bg-slate-900 relative border-t border-slate-800/50">
          <div className="container px-4 md:px-6 mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                  ¿Cansado de dietas de moda y rutinas que <span className="text-red-400 underline decoration-red-400/30 underline-offset-4">no te funcionan</span>?
                </h2>
                <p className="text-slate-400 text-lg leading-relaxed">
                  El 92% de las personas que empiezan un plan genérico abandonan en la primera semana. ¿La razón? El plan no fue diseñado para ellos. Su estilo de vida, sus lesiones pasadas, o simplemente su nivel actual no se tomaron en cuenta.
                </p>
                <ul className="space-y-4 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="bg-red-500/10 text-red-400 p-1 rounded-full shrink-0 mt-0.5">
                      <Zap className="h-4 w-4" />
                    </span>
                    <p>Pagas altas cuotas por entrenadores personales que te dan rutinas en Excel copiadas y pegadas.</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-red-500/10 text-red-400 p-1 rounded-full shrink-0 mt-0.5">
                      <Zap className="h-4 w-4" />
                    </span>
                    <p>Sufres dolores o molestias porque los ejercicios no se adaptan a tu morfología o lesiones previas.</p>
                  </li>
                </ul>
              </div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 flex flex-col items-center justify-center p-8 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
                 <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-[2px]"></div>
                 <h3 className="relative z-10 text-2xl font-bold text-center text-white mb-4">Es momento de cambiar las reglas.</h3>
                 <p className="relative z-10 text-slate-300 text-center">Tu cuerpo es único y necesita un método diseñado matemáticamente para ti.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Solution Section (PAS - Solution) */}
        <section id="solution" className="w-full py-24 bg-slate-950">
          <div className="container px-4 md:px-6 mx-auto max-w-6xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
              La Inteligencia Artificial aplicada al Fitness
            </h2>
            <p className="text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
              Analizamos 25 puntos clave de tu perfil y usamos algoritmos avanzados para estructurar el plan de 30 días más eficiente de tu vida.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                <Brain className="h-12 w-12 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-3">Hiper-Personalización</h3>
                <p className="text-slate-400">Analizamos edad, peso biomecánico, lesiones, enfermedades crónicas y horas de sueño para diseñar tu plan.</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                <Dumbbell className="h-12 w-12 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-3">Ejercicios Precisos</h3>
                <p className="text-slate-400">Selección de movimientos, series y repeticiones optimizadas matemáticamente para tu nivel de acondicionamiento.</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition-colors group">
                <Activity className="h-12 w-12 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-3">Nutrición Alineada</h3>
                <p className="text-slate-400">Pautas calorícas y de macronutrientes calculadas dinámicamente según tu Tasa Metabólica Basal y objetivo.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. How it Works (StoryBrand) */}
        <section id="how-it-works" className="w-full py-24 bg-slate-900/50 relative border-y border-slate-800/50">
          <div className="container px-4 md:px-6 mx-auto max-w-5xl text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-16">
              Empieza en 3 simples pasos
            </h2>
            
            <div className="grid md:grid-cols-3 gap-10 relative">
              <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 -translate-y-1/2 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">1</div>
                <h3 className="text-xl font-bold text-white mb-2">Comienza el Test</h3>
                <p className="text-slate-400 text-center text-sm px-4">Responde nuestro cuestionario de 25 preguntas sobre tu cuerpo, objetivos y limitaciones.</p>
              </div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">2</div>
                <h3 className="text-xl font-bold text-white mb-2">Procesamiento IA</h3>
                <p className="text-slate-400 text-center text-sm px-4">Nuestro modelo de lenguaje experto en fitness analiza tu perfil y genera tu plan maestro.</p>
              </div>
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 text-2xl font-bold mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">3</div>
                <h3 className="text-xl font-bold text-white mb-2">Recibe tu PDF</h3>
                <p className="text-slate-400 text-center text-sm px-4">Descarga de inmediato un hermoso PDF interactivo con tu hoja de ruta completa de 30 días.</p>
              </div>
            </div>
            
            <div className="mt-16">
               <Link href="/wizard">
                  <Button variant="outline" className="border-emerald-500 text-emerald-400 hover:bg-emerald-500/10 h-14 px-8 text-lg rounded-full">
                    Empezar mi transformación ahora <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
            </div>
          </div>
        </section>

        {/* 5. Pricing (Scarcity / Action) */}
        <section id="pricing" className="w-full py-24 bg-slate-950">
          <div className="container px-4 md:px-6 mx-auto max-w-4xl">
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-0 p-4">
                <div className="bg-red-500/90 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                  OFERTA ESPECIAL
                </div>
              </div>
              
              <div className="flex-1 space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-white">Tu Plan Definitivo</h2>
                <ul className="space-y-3 pt-4">
                  <li className="flex items-center text-slate-300"><CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3 shrink-0" /> Plan de entrenamiento de 30 días</li>
                  <li className="flex items-center text-slate-300"><CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3 shrink-0" /> Consejos nutricionales personalizados</li>
                  <li className="flex items-center text-slate-300"><CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3 shrink-0" /> Formato PDF Premium y Seguro</li>
                  <li className="flex items-center text-slate-300"><CheckCircle2 className="h-5 w-5 text-emerald-400 mr-3 shrink-0" /> Envío inmediato a tu correo</li>
                </ul>
              </div>
              
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center min-w-[300px]">
                <div className="text-slate-400 line-through text-lg mb-1">$49.99</div>
                <div className="text-5xl font-extrabold text-white mb-2">$3.99<span className="text-xl text-slate-500 font-medium">/único pago</span></div>
                <p className="text-sm text-slate-400 mb-6">Menos de lo que cuesta un café.</p>
                <Link href="/wizard" className="block w-full">
                  <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold h-12 rounded-xl text-md transition-all">
                    Generar Mi Plan
                  </Button>
                </Link>
                <p className="text-xs text-slate-500 mt-4">Pago seguro garantizado por Stripe.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 flex items-center justify-center text-slate-500 bg-slate-950">
        <p className="text-sm">© 2026 AIFitTutor. Reservados todos los derechos.</p>
      </footer>
    </div>
  );
}
