import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WizardState {
  answers: Record<string, string>;
  setAnswer: (id: string, value: string) => void;
  resetAnswers: () => void;
}

export const useWizardStore = create<WizardState>()(
  persist(
    (set) => ({
      answers: {},
      setAnswer: (id, value) => set((state) => ({ answers: { ...state.answers, [id]: value } })),
      resetAnswers: () => set({ answers: {} }),
    }),
    {
      name: "wizard-storage",
    }
  )
);
