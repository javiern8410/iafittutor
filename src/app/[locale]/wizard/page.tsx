"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X, Check, ArrowLeft, ArrowRight } from "lucide-react";
import { useWizardStore } from "@/features/wizard/store";
import { getWizardQuestions } from "@/features/wizard/questions";
import { sendGAEvent } from "@next/third-parties/google";
import { useTranslations } from "next-intl";

export default function WizardPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const answers = useWizardStore((state) => state.answers);
  const setAnswer = useWizardStore((state) => state.setAnswer);

  const t = useTranslations("Wizard");
  const tUI = useTranslations("WizardUI");
  const wizardQuestions = getWizardQuestions(t);

  const totalSteps = wizardQuestions.length;
  const currentQuestion = wizardQuestions[currentStep];

  useEffect(() => {
    if (currentQuestion) {
      sendGAEvent("event", "wizard_step_viewed", { step: currentStep + 1, question_id: currentQuestion.id });
    }
  }, [currentStep, currentQuestion]);

  const totalActionableSteps = wizardQuestions.filter((q) => q.type !== "info").length;
  const currentActionableStep = wizardQuestions
    .slice(0, currentStep + 1)
    .filter((q) => q.type !== "info").length;

  const progressPercentage = (currentActionableStep / totalActionableSteps) * 100;

  const currentAnswer = answers[currentQuestion.id] || "";
  const isNextDisabled = currentQuestion.type !== "info" && currentQuestion.required && !currentAnswer;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      sendGAEvent("event", "wizard_completed");
      router.push("/checkout");    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    router.push("/");
  };

  const renderInfoContent = () => {
    switch (currentQuestion.id) {
      case "info_bmi":
        const height = parseFloat(answers.altura || "175");
        const weight = parseFloat(answers.peso_actual || "75");
        const bmi = height > 0 ? (weight / Math.pow(height / 100, 2)) : 0;
        const status = bmi < 18.5 ? tUI("status.underweight") : bmi < 25 ? tUI("status.normal") : bmi < 30 ? tUI("status.overweight") : tUI("status.obesity");
        return (
          <div className="space-y-6 flex flex-col items-center">
            <div className="relative -mt-12 sm:-mt-16 w-32 h-32 sm:w-40 sm:h-40 bg-white rounded-[2rem] shadow-[0_20px_40px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center border-8 border-white rotate-3 transform hover:rotate-0 transition-all duration-300 z-20">
              <span className="text-5xl font-black text-[#FFA32A] drop-shadow-sm">{bmi.toFixed(1)}</span>
              <span className="text-sm font-extrabold text-[#6D68F6] mt-1 tracking-widest">{tUI("bmi")}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 leading-[1.3] text-center drop-shadow-sm pt-2">{currentQuestion.title}</h1>
            <h3 className="text-lg font-bold text-[#6D68F6] uppercase tracking-wider bg-[#6D68F6]/10 px-6 py-2 rounded-full ring-1 ring-[#6D68F6]/20">{status}</h3>
            <p className="text-slate-500 text-center text-lg leading-relaxed max-w-md">
              {tUI("bmiDescriptionBase")} <strong className="text-slate-800">{answers.peso_objetivo || "?"} kg</strong>.
            </p>
          </div>
        );
      case "info_fitness":
      case "info_water":
      default:
        return (
          <div className="space-y-6 flex flex-col items-center text-center">
            <div className="relative -mt-10 sm:-mt-14 w-24 h-24 sm:w-28 sm:h-28 bg-[#6D68F6] rounded-3xl shadow-[0_15px_30px_rgba(109,104,246,0.3)] flex items-center justify-center border-4 border-white rotate-[-5deg] transform hover:rotate-0 transition-all z-20">
              <Check className="text-white w-12 h-12 stroke-[3px]" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 leading-[1.3] mt-4">{currentQuestion.title}</h1>
            <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
              {currentQuestion.description || ""}
            </p>
          </div>
        );
    }
  };

  const renderQuestionInput = () => {
    if (currentQuestion.type === "info") return renderInfoContent();

    switch (currentQuestion.type) {
      case "radio":
        return (
          <div className="flex flex-col space-y-4">
            {currentQuestion.options?.map((option) => (
              <label
                key={option.value}
                className={`flex items-center justify-between p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer font-medium text-lg ${currentAnswer === option.value
                  ? "bg-[#FFA32A] border-[#FFA32A] text-white shadow-md relative overflow-hidden"
                  : "bg-transparent border-slate-200 text-slate-500 hover:border-[#FFA32A]/40 hover:bg-slate-50"
                  }`}
              >
                {/* Subtle overlay pattern for selected state as seen in reference */}
                {currentAnswer === option.value && (
                  <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', backgroundSize: '16px 16px' }} />
                )}

                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option.value}
                  checked={currentAnswer === option.value}
                  onChange={() => setAnswer(currentQuestion.id, option.value)}
                  className="hidden"
                />
                <span className="relative z-10">{option.label}</span>

                {currentAnswer === option.value && (
                  <div className="relative z-10 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Check size={16} className="text-white" strokeWidth={3} />
                  </div>
                )}
              </label>
            ))}
          </div>
        );
      case "text":
      case "number":
        return (
          <div className="mt-4">
            <input
              type={currentQuestion.type}
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="w-full h-16 text-xl bg-white border-2 border-slate-200 focus:border-[#FFA32A] focus:ring-0 outline-none px-6 rounded-2xl text-slate-800 placeholder:text-slate-400 font-medium transition-colors"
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
          <div className="mt-4">
            <textarea
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="w-full min-h-[160px] text-lg bg-white border-2 border-slate-200 focus:border-[#FFA32A] focus:ring-0 outline-none p-6 rounded-2xl text-slate-800 placeholder:text-slate-400 font-medium transition-colors resize-none"
            />
          </div>
        );
      case "select":
        return (
          <div className="mt-4 relative">
            <select
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="w-full h-16 text-xl bg-white border-2 border-slate-200 focus:border-[#FFA32A] focus:ring-0 outline-none px-6 rounded-2xl text-slate-800 appearance-none font-medium transition-colors"
            >
              <option value="" disabled>{tUI("selectOption")}</option>
              {currentQuestion.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#6D68F6] text-white flex flex-col relative overflow-hidden font-sans">

      <div className="w-full max-w-xl mx-auto flex flex-col flex-1 px-6 pt-16 pb-12 z-10">

        {/* Header Progress */}
        <div className="mb-8 z-10 px-2 lg:px-0">
          <div className="text-xl font-bold mb-4 tracking-wide text-white/90">
            {currentQuestion.type === "info"
              ? tUI("infoTitle")
              : `${tUI("questionPrefix")} ${currentActionableStep} / ${totalActionableSteps}`}
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FFA32A] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${Math.max(5, progressPercentage)}%` }}
            />
          </div>
        </div>

        {/* Card Stack Area */}
        <div className="relative flex-1 flex flex-col mt-4 mb-8">

          {/* Decorative background stacked cards */}
          <div className="absolute inset-x-6 -bottom-4 top-10 bg-[#5B55E2] rounded-[2.5rem] z-0" />
          <div className="absolute inset-x-12 -bottom-8 top-10 bg-[#4742BE] rounded-[2.5rem] z-0" />

          {/* Main Content White Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              className="relative bg-white text-slate-800 rounded-[2.5rem] shadow-2xl flex flex-col z-10 h-full min-h-[500px]"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -30, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >

              {/* Professional Hero Image */}
              {currentQuestion.image && (
                <div className="absolute top-0 left-0 w-full h-[220px] sm:h-[280px] rounded-t-[2.5rem] overflow-hidden z-0 pointer-events-none">
                  <img src={currentQuestion.image} className="w-full h-full object-cover" alt="Context" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
                </div>
              )}

              {/* Content Container */}
              <div className={`flex flex-col flex-1 px-6 sm:px-10 pb-8 sm:pb-10 relative z-10 ${currentQuestion.image && currentQuestion.type !== 'info' ? 'pt-[160px] sm:pt-[220px]' : currentQuestion.type === 'info' && currentQuestion.image ? 'pt-[140px] sm:pt-[200px]' : 'pt-8 sm:pt-10'}`}>

                {currentQuestion.type !== "info" && (
                  <h1 className={`text-3xl sm:text-4xl font-extrabold mb-8 text-slate-900 leading-[1.25] tracking-tight drop-shadow-sm ${currentQuestion.image ? 'mt-4' : ''}`}>
                    {currentQuestion.title}
                  </h1>
                )}

                <div className="flex-1 w-full relative z-20">
                  {renderQuestionInput()}
                </div>

                {/* Bottom Buttons pinned inside card or right at the bottom */}
                <div className="w-full flex items-center justify-between mt-12 mb-[-20px] sm:mb-[-40px] lg:mb-[-20px] gap-2 sm:gap-4 relative z-30">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className="bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 font-bold px-4 sm:px-6 py-4 sm:py-5 rounded-[1.5rem] shadow-[0_10px_20px_rgba(0,0,0,0.05)] border-2 border-slate-200 transition-all flex items-center justify-center transform hover:-translate-y-1 flex-1 sm:flex-none"
                  >
                    <ArrowLeft className="mr-1 sm:mr-2" size={20} /> <span className="hidden sm:inline">{tUI("back")}</span>
                  </button>

                  <button
                    onClick={handleClose}
                    className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-slate-100/90 backdrop-blur hover:bg-red-100 text-slate-400 hover:text-red-500 border-4 border-white shadow-xl flex items-center justify-center transition-all transform hover:scale-110"
                    aria-label="Salir del cuestionario"
                  >
                    <X size={28} strokeWidth={3} />
                  </button>

                  <button
                    onClick={handleNext}
                    disabled={isNextDisabled}
                    className="bg-[#FFA32A] hover:bg-[#F29415] disabled:bg-[#FFA32A]/50 disabled:cursor-not-allowed text-white font-bold px-4 sm:px-6 py-4 sm:py-5 rounded-[1.5rem] shadow-[0_10px_20px_rgba(255,163,42,0.4)] transition-all flex items-center justify-center transform hover:-translate-y-1 flex-1 sm:flex-none"
                  >
                    <span className="hidden sm:inline">{currentStep === totalSteps - 1 ? tUI("finish") : tUI("next")}</span> <ArrowRight className="ml-1 sm:ml-2" size={20} />
                  </button>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer for SEO Links */}
        <div className="mt-4 flex flex-col items-center justify-center space-y-2 opacity-60 hover:opacity-100 transition-opacity duration-300 relative z-10 pb-4">
          <div className="flex items-center space-x-4 text-xs font-medium text-white/70">
            <Link href="/" className="hover:text-white transition-colors">{tUI("home")}</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-white transition-colors">{tUI("privacy")}</Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-white transition-colors">{tUI("terms")}</Link>
          </div>
          <p className="text-[10px] text-white/50">&copy; {new Date().getFullYear()} AIFitTutor. {tUI("rights")}</p>
        </div>

      </div>
    </div>
  );
}
