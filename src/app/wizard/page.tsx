"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Activity, CheckCircle2, Zap, Droplet, Heart, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { wizardQuestions } from "@/features/wizard/questions";
import { useWizardStore } from "@/features/wizard/store";

export default function WizardPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const answers = useWizardStore((state) => state.answers);
  const setAnswer = useWizardStore((state) => state.setAnswer);

  const totalSteps = wizardQuestions.length;
  const currentQuestion = wizardQuestions[currentStep];
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  const currentAnswer = answers[currentQuestion.id] || "";
  const isNextDisabled = currentQuestion.type !== "info" && currentQuestion.required && !currentAnswer;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push("/checkout");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      router.push("/");
    }
  };

  const renderInfoContent = () => {
    switch(currentQuestion.id) {
      case "info_bmi":
        const height = parseFloat(answers.altura || "175");
        const weight = parseFloat(answers.peso_actual || "75");
        const bmi = height > 0 ? (weight / Math.pow(height / 100, 2)) : 0;
        const status = bmi < 18.5 ? "Bajo peso" : bmi < 25 ? "Peso normal" : bmi < 30 ? "Sobrepeso" : "Obesidad";
        return (
          <div className="space-y-6 text-center w-full">
            <div className="flex flex-col items-center justify-center py-12 px-6 bg-emerald-500/10 rounded-[2rem] border border-emerald-500/20 shadow-inner">
              <Heart className="w-12 h-12 text-emerald-400 mb-4 animate-pulse" />
              <div className="text-7xl font-black text-white drop-shadow-lg">{bmi.toFixed(1)}</div>
              <div className="text-xl font-bold text-emerald-300 uppercase tracking-widest mt-2">{status}</div>
            </div>
            <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed mt-6">
              Esta es tu métrica base. Usaremos este índice junto a tu objetivo de <span className="text-white font-bold">{answers.peso_objetivo || "?"} kg</span> para construir el plan metabólico perfecto.
            </p>
          </div>
        );
      case "info_fitness":
        return (
          <div className="space-y-6 text-center w-full">
            <div className="flex flex-col items-center justify-center py-12 px-6 bg-indigo-500/10 rounded-[2rem] border border-indigo-500/20 shadow-inner">
              <Target className="w-12 h-12 text-indigo-400 mb-4" />
              <div className="text-3xl font-bold text-white mb-2">Perfil Establecido</div>
              <p className="text-indigo-200 text-lg italic">"A gran visión, grandes resultados"</p>
            </div>
            <p className="text-slate-300 text-lg sm:text-xl font-light leading-relaxed mt-6">
              Considerando tu experiencia como <span className="text-white font-bold">{answers.nivel_experiencia?.replace(/_/g, ' ') || "atleta"}</span>, la estructura de tus rutinas será diseñada para máxima hipertrofia o quema de grasa sin sobreentrenamiento.
            </p>
          </div>
        );
      case "info_water":
        return (
          <div className="space-y-6 text-center w-full">
            <div className="flex flex-col items-center justify-center py-12 px-6 bg-blue-500/10 rounded-[2rem] border border-blue-500/20 shadow-inner">
              <Droplet className="w-12 h-12 text-blue-400 mb-4 animate-bounce" />
              <div className="text-4xl font-bold text-white mb-2">El Motor del Metabolismo</div>
              <p className="text-blue-200 text-lg">Garantizar una hidratación adecuada acelerará tus progresos.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderQuestionInput = () => {
    if (currentQuestion.type === "info") return renderInfoContent();

    switch (currentQuestion.type) {
      case "radio":
        return (
          <div className="flex flex-col space-y-4 mt-6">
            {currentQuestion.options?.map((option) => (
              <label
                key={option.value}
                className={`flex items-center space-x-4 border-2 p-5 rounded-2xl cursor-pointer transition-all duration-300 group ${
                  currentAnswer === option.value
                    ? "border-emerald-500 bg-emerald-500/15 text-white shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                    : "border-white/10 text-slate-300 hover:border-emerald-500/50 hover:bg-white/5"
                }`}
              >
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option.value}
                  checked={currentAnswer === option.value}
                  onChange={() => setAnswer(currentQuestion.id, option.value)}
                  className="hidden"
                />
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  currentAnswer === option.value ? "border-emerald-400 bg-emerald-500/20" : "border-slate-500 group-hover:border-emerald-400/50"
                }`}>
                  {currentAnswer === option.value && <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,1)]" />}
                </div>
                <span className="text-lg lg:text-xl font-medium">{option.label}</span>
              </label>
            ))}
          </div>
        );
      case "text":
      case "number":
        return (
          <div className="mt-8">
            <Input
              type={currentQuestion.type}
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="h-20 text-2xl bg-black/40 border-white/10 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 px-8 rounded-2xl shadow-inner text-white placeholder:text-slate-600 font-bold"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isNextDisabled) {
                  handleNext();
                }
              }}
            />
          </div>
        );
      case "textarea":
        return (
          <div className="mt-8">
            <Textarea
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="min-h-[200px] text-xl bg-black/40 border-white/10 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 p-8 rounded-2xl shadow-inner text-white placeholder:text-slate-600 resize-none font-medium"
            />
          </div>
        );
      case "select":
        return (
          <div className="mt-8">
            <Select value={currentAnswer} onValueChange={(val) => setAnswer(currentQuestion.id, val ?? "")}>
              <SelectTrigger className="h-20 text-xl bg-black/40 border-white/10 focus:ring-emerald-500 focus:border-emerald-500 px-8 rounded-2xl text-white font-medium">
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-white/10 text-white rounded-2xl">
                {currentQuestion.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="focus:bg-emerald-500/20 focus:text-emerald-300 text-lg py-4 cursor-pointer">
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
      default:
        return null;
    }
  };

  const displayImage = currentQuestion.image || "/images/wizard/wizard_general_fitness_1774188837811.png";

  return (
    <div className="min-h-screen bg-[#050505] text-slate-50 flex items-center justify-center font-sans relative overflow-x-hidden selection:bg-emerald-500/30">
      
      {/* Immersive Background Gradients */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-700/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-700/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full h-full min-h-screen max-w-7xl mx-auto flex flex-col z-10 px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Header / Logo */}
        <header className="flex items-center justify-between mb-8 sm:mb-12 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.5)]">
              <Zap className="h-7 w-7 text-black drop-shadow-sm" />
            </div>
            <span className="font-extrabold text-3xl tracking-tight text-white drop-shadow-lg">AIFit<span className="text-emerald-400">Tutor</span></span>
          </div>
          <div className="w-48 sm:w-64">
            <div className="flex justify-between text-xs sm:text-sm font-bold text-emerald-400 mb-2 uppercase tracking-wider">
              <span>Progreso</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3 bg-white/5 rounded-full overflow-hidden [&>div]:bg-gradient-to-r [&>div]:from-teal-500 [&>div]:to-emerald-400 shadow-inner border border-white/5" />
          </div>
        </header>

        {/* Main Content Area: Card Layout */}
        <main className="flex-1 flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-10">
          
          {/* Left Column: Huge Image Panel */}
          <div className="w-full lg:w-5/12 xl:w-1/2 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={displayImage}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.5, ease: "anticipate" }}
                className="relative w-full h-[30vh] sm:h-[40vh] lg:h-[75vh] min-h-[300px] rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/5 group bg-slate-900"
              >
                {/* Ensure absolute path correctness and use img for foolproof rendering */}
                <img 
                  src={displayImage}
                  alt="Fitness Context"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                
                {/* Vignette Overlay for premium look */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/40 to-transparent mix-blend-overlay" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="w-full lg:w-7/12 xl:w-1/2 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 200, damping: 20 }}
                className="w-full bg-white/[0.03] backdrop-blur-3xl p-6 sm:p-10 lg:p-14 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 text-white tracking-tight leading-[1.1] drop-shadow-md">
                  {currentQuestion.title}
                </h1>
                
                {currentQuestion.description && (
                  <p className="text-slate-400 mb-8 font-medium text-lg lg:text-xl">{currentQuestion.description}</p>
                )}

                <div className="mt-8 mb-12">
                  {renderQuestionInput()}
                </div>

                <div className="mt-auto flex justify-between items-center pt-8 border-t border-white/10">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    className="text-slate-400 hover:text-white hover:bg-white/10 rounded-2xl h-14 px-6 text-lg font-bold transition-all"
                  >
                    <ArrowLeft className="mr-3 h-6 w-6" /> Atrás
                  </Button>

                  <Button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className="bg-white text-black hover:bg-emerald-400 font-extrabold px-8 sm:px-10 h-16 rounded-2xl text-lg lg:text-xl shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(52,211,153,0.6)] transition-all duration-300 data-[disabled]:opacity-30 data-[disabled]:cursor-not-allowed group"
                  >
                    {currentStep === totalSteps - 1 ? (
                      <>Comenzar <CheckCircle2 className="ml-3 h-7 w-7 group-hover:scale-110 transition-transform" /></>
                    ) : (
                      <>Siguiente <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </main>
      </div>
    </div>
  );
}
