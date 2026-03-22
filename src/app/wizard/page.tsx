"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Activity, CheckCircle2 } from "lucide-react";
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
  const isNextDisabled = currentQuestion.required && !currentAnswer;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Todo: Navigate to Supabase Auth / Checkout page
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

  const renderQuestionInput = () => {
    switch (currentQuestion.type) {
      case "radio":
        return (
          <div className="flex flex-col space-y-3 mt-4">
            {currentQuestion.options?.map((option) => (
              <div
                key={option.value}
                onClick={() => setAnswer(currentQuestion.id, option.value)}
                className={`flex items-center space-x-3 border p-4 rounded-xl cursor-pointer transition-all ${currentAnswer === option.value
                    ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                    : "border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800"
                  }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${currentAnswer === option.value ? "border-emerald-500" : "border-slate-600"
                  }`}>
                  {currentAnswer === option.value && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />}
                </div>
                <span className="text-base font-medium select-none">{option.label}</span>
              </div>
            ))}
          </div>
        );
      case "text":
      case "number":
        return (
          <div className="mt-4">
            <Input
              type={currentQuestion.type}
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="h-14 text-lg bg-slate-900 border-slate-700 focus-visible:ring-emerald-500 px-4"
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
            <Textarea
              placeholder={currentQuestion.placeholder}
              value={currentAnswer}
              onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
              className="min-h-[140px] text-lg bg-slate-900 border-slate-700 focus-visible:ring-emerald-500 p-4"
            />
          </div>
        );
      case "select":
        return (
          <div className="mt-4">
            <Select value={currentAnswer} onValueChange={(val) => setAnswer(currentQuestion.id, val ?? "")}>
              <SelectTrigger className="h-14 text-lg bg-slate-900 border-slate-700 focus:ring-emerald-500 px-4">
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
                {currentQuestion.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value} className="focus:bg-slate-800 focus:text-white">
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans selection:bg-emerald-500/30">
      <header className="px-6 h-20 flex items-center border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-emerald-400" />
          <span className="font-bold text-xl tracking-tighter text-white hidden sm:block">AIFitTutor</span>
        </div>
        <div className="ml-auto w-full max-w-xs md:max-w-md ml-8 mr-4">
          <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium">
            <span>Progreso</span>
            <span>{currentStep + 1} de {totalSteps}</span>
          </div>
          <Progress value={progressPercentage} className="h-2 bg-slate-800 indicator-emerald" />
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-2xl relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full bg-slate-900/50 p-6 md:p-10 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-sm"
            >
              <h1 className="text-2xl md:text-3xl font-bold mb-2 text-white">{currentQuestion.title}</h1>
              {currentQuestion.description && (
                <p className="text-slate-400 mb-6 font-light">{currentQuestion.description}</p>
              )}

              <div className="mt-8">
                {renderQuestionInput()}
              </div>

              <div className="mt-12 flex justify-between items-center pt-6 border-t border-slate-800">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Atrás
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={isNextDisabled}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-8 h-12 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all data-[disabled]:opacity-50"
                >
                  {currentStep === totalSteps - 1 ? (
                    <>Completar <CheckCircle2 className="ml-2 h-5 w-5" /></>
                  ) : (
                    <>Siguiente <ArrowRight className="ml-2 h-5 w-5" /></>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
