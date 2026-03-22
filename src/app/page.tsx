"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Activity, Brain, CheckCircle2, Dumbbell, Zap, ChevronRight, Star, Target, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-[#FFA32A]/30 bg-white overflow-x-hidden">

      {/* Premium Glassmorphic Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b ${isScrolled
          ? "h-16 bg-white/70 backdrop-blur-2xl border-slate-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.05)] flex items-center px-6 lg:px-14"
          : "h-28 bg-transparent border-transparent flex items-center px-6 lg:px-16"
          }`}
      >
        <Link className="flex items-center justify-center gap-3 group" href="/">
          <div className={`rounded-xl bg-gradient-to-br from-[#FFA32A] to-orange-500 flex items-center justify-center shadow-[0_10px_20px_rgba(255,163,42,0.3)] transition-all duration-300 ${isScrolled ? 'w-10 h-10' : 'w-12 h-12'}`}>
            <Zap className={`text-white group-hover:scale-110 transition-transform ${isScrolled ? 'h-5 w-5' : 'h-6 w-6'}`} />
          </div>
          <span className={`font-black tracking-tight transition-all duration-300 ${isScrolled ? 'text-2xl text-slate-800' : 'text-3xl text-white drop-shadow-md'}`}>
            AIFit<span className="text-[#FFA32A]">Tutor</span>
          </span>
        </Link>
        <nav className="ml-auto hidden md:flex items-center gap-10">
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#problem">
            El Problema
          </Link>
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#solution">
            La Solución
          </Link>
          <Link className={`text-sm font-bold transition-all ${isScrolled ? 'text-slate-600 hover:text-[#FFA32A]' : 'text-white/90 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]'}`} href="#pricing">
            Precios
          </Link>
          <Link href="/wizard">
            <Button className={`bg-[#FFA32A] hover:bg-[#F29415] text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl ${isScrolled ? 'h-11 px-6' : 'h-14 px-8 text-lg'}`}>
              Evaluarme Ahora
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">

        {/* 1. Immersive Hero Section */}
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

                <Link href="/wizard" className="relative z-10 block">
                  <Button className="bg-[#FFA32A] hover:bg-amber-400 text-slate-900 font-black h-20 px-8 sm:px-14 text-xl sm:text-2xl rounded-[2rem] shadow-[0_20px_50px_rgba(255,163,42,0.5)] ring-4 ring-[#FFA32A]/20 transition-all transform hover:-translate-y-2 hover:scale-[1.02] group overflow-hidden">
                    <span className="relative z-10 flex items-center">
                      Diagnóstico Gratuito
                      <ArrowRight className="ml-3 h-8 w-8 group-hover:translate-x-2 transition-transform" />
                    </span>
                    {/* Reflection sweep effect */}
                    <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-[shimmer_1.5s_infinite]" />
                  </Button>
                </Link>

                {/* Social Proof floating below */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 opacity-90">
                  <div className="flex -space-x-4">
                    {/* Fake Avatars constructed with CSS to show proof */}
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

        {/* 2. Problem Section (Glassmorphism & Crisp White) */}
        <section id="problem" className="w-full py-24 md:py-32 bg-white relative">
          <div className="container px-4 md:px-6 mx-auto max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] mb-6">
                Estás gastando dinero en rutinas que <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">fueron hechas para alguien más.</span>
              </h2>
              <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-medium">
                El 92% de las personas que empiezan un plan genérico abandonan en la primera semana. ¿La razón? Su estilo de vida y nivel actual nunca fueron tomados en cuenta.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="group flex flex-col items-start gap-4 p-8 rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(109,104,246,0.15)] transition-all duration-300 hover:-translate-y-2">
                  <div className="bg-red-50 text-red-500 p-5 rounded-3xl w-20 h-20 flex justify-center items-center group-hover:bg-red-500 group-hover:text-white transition-colors duration-500">
                    <Zap className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Planes Genéricos Inútiles</h3>
                  <p className="text-slate-500 text-lg leading-relaxed">Entrenadores personales saturados te asignan PDFs en Excel copiados y pegados que no responden a tus metas.</p>
                </div>

                <div className="group flex flex-col items-start gap-4 p-8 rounded-[2.5rem] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 hover:shadow-[0_20px_50px_rgba(109,104,246,0.15)] transition-all duration-300 hover:-translate-y-2">
                  <div className="bg-red-50 text-red-500 p-5 rounded-3xl w-20 h-20 flex justify-center items-center group-hover:bg-red-500 group-hover:text-white transition-colors duration-500">
                    <Activity className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Lesiones Innecesarias</h3>
                  <p className="text-slate-500 text-lg leading-relaxed">Experimentas dolores físicos porque los ejercicios prescritos no respetan tus limitaciones ni morfología ósea.</p>
                </div>
              </div>

              <div className="relative h-[600px] w-full max-w-lg mx-auto lg:ml-auto">
                {/* Insane floating glow behind the image */}
                <div className="absolute inset-0 bg-[#6D68F6]/20 rounded-[3rem] blur-2xl transform scale-110" />

                <div className="relative h-full w-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-slate-100 flex flex-col items-center justify-end pb-12 bg-[url('/images/image_ls8um3ls8um3ls8u.png')] bg-cover bg-center group">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent group-hover:opacity-80 transition-opacity duration-700"></div>

                  <div className="relative z-10 px-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-16 h-16 bg-[#FFA32A] rounded-2xl flex items-center justify-center mb-6 shadow-xl drop-shadow-[0_0_15px_rgba(255,163,42,0.8)]">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-4xl font-extrabold text-white mb-4 leading-tight">La ingeniería a tu favor.</h3>
                    <p className="text-slate-300 text-lg font-medium leading-relaxed">Cambiamos las suposiciones por matemática biométrica.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Solution Section (Advanced Glassmorphism Wizard Cards Style) */}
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

        {/* 4. How it Works (Modern Roadmap) */}
        <section id="how-it-works" className="w-full py-32 bg-slate-50 relative overflow-hidden">
          {/* Top curve inversion logic can be SVG, but let's keep it clean bg */}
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
              <Link href="/wizard" className="relative z-10 block w-full sm:w-auto">
                <Button className="w-full bg-[#6D68F6] text-white hover:bg-[#5B55E2] font-black h-auto py-5 sm:py-0 sm:h-20 lg:h-24 px-6 sm:px-10 lg:px-14 text-lg sm:text-2xl lg:text-3xl rounded-2xl sm:rounded-[2rem] lg:rounded-[2.5rem] shadow-[0_20px_50px_rgba(109,104,246,0.5)] transition-all transform sm:hover:-translate-y-2 group flex items-center justify-center">
                  <span className="text-center sm:text-left">Iniciar mi Transformación</span>
                  <ChevronRight className="ml-2 sm:ml-4 h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-white/50 group-hover:text-white group-hover:translate-x-3 transition-all shrink-0" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Pricing (Ultimate Scarcity / High Contrast Transparency block) */}
        <section id="pricing" className="w-full py-20 lg:py-48 bg-white relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
            <div className="bg-[#0A0A0A] rounded-[2.5rem] lg:rounded-[3.5rem] p-6 sm:p-10 lg:p-20 relative overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 border border-white/10">

              <div className="absolute top-0 right-0 p-8 z-30 hidden md:block">
                <div className="bg-gradient-to-r from-red-500 to-rose-400 text-white text-sm font-black px-8 py-3 rounded-full shadow-[0_10px_30px_rgba(239,68,68,0.5)] animate-bounce tracking-widest border border-white/20">
                  OFERTA RELÁMPAGO ⚡
                </div>
              </div>

              {/* Insane internal glow in dark card */}
              <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#6D68F6]/40 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#FFA32A]/20 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

              <div className="flex-1 space-y-6 lg:space-y-8 relative z-20 w-full">
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] drop-shadow-2xl text-center lg:text-left">
                  Acceso Total al Plan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6D68F6] to-indigo-300">Maestro.</span>
                </h2>
                <ul className="space-y-4 lg:space-y-6 pt-4 lg:pt-6">
                  <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                    Roadmap absoluto de hipertrofia o grasa
                  </li>
                  <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                    Distribución precisa de macronutrientes
                  </li>
                  <li className="flex items-start lg:items-center text-slate-300 text-base sm:text-lg md:text-2xl font-semibold hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="h-6 w-6 lg:h-8 lg:w-8 text-[#FFA32A] mr-3 lg:mr-5 shrink-0 drop-shadow-[0_0_10px_rgba(255,163,42,0.8)] mt-0.5 lg:mt-0" />
                    Formato PDF Premium interactivo
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-2xl rounded-[2rem] lg:rounded-[3rem] p-6 sm:p-10 md:p-12 text-center w-full lg:max-w-[480px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 relative z-20 transform lg:hover:scale-105 transition-transform duration-500">
                <div className="inline-block bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-slate-300 font-bold mb-4 sm:mb-6 text-xs sm:text-sm tracking-widest uppercase">Valor Real <span className="line-through decoration-red-500 decoration-[2px] sm:decoration-[3px] ml-1 sm:ml-2 text-white">$49.99</span></div>
                <div className="text-6xl sm:text-[5rem] lg:text-[5.5rem] font-black text-white mb-2 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] leading-none">
                  $3.99
                </div>
                <p className="text-lg sm:text-xl text-slate-300 mb-6 lg:mb-10 font-bold block">Cobro único de por vida.</p>
                <Link href="/wizard" className="block w-full">
                  <Button className="w-full bg-[#FFA32A] hover:bg-amber-400 text-slate-900 font-black h-16 sm:h-20 lg:h-24 rounded-2xl lg:rounded-[2rem] text-xl sm:text-2xl lg:text-3xl transition-all shadow-[0_0_30px_rgba(255,163,42,0.5)] lg:hover:shadow-[0_0_50px_rgba(255,163,42,0.8)] transform lg:hover:-translate-y-1">
                    Lo Quiero Ahora
                  </Button>
                </Link>
                <div className="flex items-center justify-center gap-2 lg:gap-3 mt-6 lg:mt-8">
                  <Shield className="w-5 h-5 lg:w-6 lg:h-6 text-emerald-400 shrink-0" />
                  <p className="text-xs sm:text-sm text-slate-400 font-bold">Pago encriptado SSL por Stripe.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Modern Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16 flex flex-col sm:flex-row items-center justify-between px-6 lg:px-20 text-slate-500">
        <div className="flex items-center gap-3 mb-6 sm:mb-0">
          <div className="bg-[#FFA32A]/20 p-2 rounded-xl">
            <Zap className="h-6 w-6 text-[#FFA32A]" />
          </div>
          <span className="font-extrabold text-2xl tracking-tighter text-white">AIFit<span className="text-[#FFA32A]">Tutor</span></span>
        </div>
        <p className="text-lg font-medium text-slate-500">© 2026 Inteligencia Aplicada al Fitness. Reservados todos los derechos.</p>
      </footer>

      {/* Fallback CSS for animation injected dynamically */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
