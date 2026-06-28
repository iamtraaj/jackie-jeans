import { create } from "zustand";
import { persist } from "zustand/middleware";
import { FitProfile } from "@/types/fit";

interface FitStore {
  profile: Partial<FitProfile>;
  currentStep: number;
  flowType: "manual" | "voice" | null;
  isComplete: boolean;

  setFlowType: (type: "manual" | "voice") => void;
  updateProfile: (data: Partial<FitProfile>) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeOnboarding: () => void;
  resetStore: () => void;
}

const initialState = {
  profile: {} as Partial<FitProfile>,
  currentStep: 1,
  flowType: null as "manual" | "voice" | null,
  isComplete: false,
};

export const useFitStore = create<FitStore>()(
  persist(
    (set) => ({
      ...initialState,

      setFlowType: (type) => set({ flowType: type }),

      updateProfile: (data) =>
        set((state) => ({
          profile: { ...state.profile, ...data },
        })),

      setCurrentStep: (step) => set({ currentStep: step }),

      nextStep: () =>
        set((state) => ({ currentStep: state.currentStep + 1 })),

      prevStep: () =>
        set((state) => ({
          currentStep: Math.max(1, state.currentStep - 1),
        })),

      completeOnboarding: () => set({ isComplete: true }),

      resetStore: () => set(initialState),
    }),
    {
      name: "jackie-jeans-fit-store",
    }
  )
);
