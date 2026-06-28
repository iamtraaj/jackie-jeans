"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFitStore } from "@/store/fitStore";
import { QUIZ_QUESTIONS, DENIM_BRANDS } from "@/data/quiz";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { MultiSelect } from "@/components/MultiSelect";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { StepTransition } from "@/components/StepTransition";
import { FitProfile } from "@/types/fit";

const TOTAL_BASE_STEPS = 10;

export default function ManualOnboardingPage() {
  const router = useRouter();
  const { profile, currentStep, updateProfile, nextStep, prevStep, setCurrentStep } =
    useFitStore();

  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [localValue, setLocalValue] = useState<string | number | string[] | null>("");
  const [brandSizeIndex, setBrandSizeIndex] = useState(0);
  const [error, setError] = useState("");

  // For brand sizes, we need sub-steps
  const selectedBrands: string[] = (profile.brands as string[]) || [];
  const isBrandSizesStep = currentStep === 9;
  const currentBrand = isBrandSizesStep ? selectedBrands[brandSizeIndex] : null;

  // Calculate effective total steps
  const totalSteps =
    TOTAL_BASE_STEPS -
    (selectedBrands.length === 0 ? 1 : 0); // skip brand sizes if none selected

  const question = QUIZ_QUESTIONS.find((q) => q.step === currentStep);

  // Restore local value from store when step changes
  useEffect(() => {
    if (!question) return;
    setError("");

    if (question.type === "brand-sizes") {
      const brandSizes = (profile.brandSizes as Record<string, string>) || {};
      setLocalValue(brandSizes[currentBrand || ""] || "");
    } else {
      const stored = profile[question.field as keyof FitProfile];
      if (stored !== undefined && stored !== null) {
        if (Array.isArray(stored)) {
          setLocalValue(stored as string[]);
        } else {
          setLocalValue(String(stored));
        }
      } else {
        setLocalValue(question.type === "multi-select" ? [] : "");
      }
    }
  }, [currentStep, brandSizeIndex, currentBrand, question, profile]);

  const handleContinue = () => {
    setError("");

    if (question?.type === "brand-sizes") {
      if (!localValue || String(localValue).trim() === "") {
        setError("Please enter your size.");
        return;
      }
      const existing = (profile.brandSizes as Record<string, string>) || {};
      updateProfile({
        brandSizes: {
          ...existing,
          [currentBrand!]: String(localValue).trim(),
        },
      });

      if (brandSizeIndex < selectedBrands.length - 1) {
        setBrandSizeIndex((i) => i + 1);
        setLocalValue("");
        return;
      }
    }

    if (!question) return;

    // Validation
    if (!question.optional && question.type !== "multi-select" && question.type !== "brand-sizes") {
      if (localValue === "" || localValue === null || localValue === undefined) {
        setError("Please make a selection to continue.");
        return;
      }
    }

    // Save to store
    if (question.type === "number") {
      updateProfile({
        [question.field]: localValue === "" || localValue === null ? null : Number(localValue),
      });
    } else if (question.type === "multi-select") {
      updateProfile({ [question.field]: localValue as string[] });
    } else if (question.type !== "brand-sizes") {
      const val = String(localValue).replace(/"$/, "").replace(/^"/, "");
      // For dropdown sizes that include " sign
      updateProfile({ [question.field]: val });
    }

    // Navigate forward
    setDirection("forward");

    // Skip brand sizes if no brands selected
    if (currentStep === 8 && selectedBrands.length === 0) {
      setCurrentStep(10);
      return;
    }

    if (currentStep === 9 && isBrandSizesStep) {
      setBrandSizeIndex(0);
    }

    nextStep();
  };

  const handleBack = () => {
    setDirection("back");
    setError("");
    if (isBrandSizesStep && brandSizeIndex > 0) {
      setBrandSizeIndex((i) => i - 1);
      return;
    }
    if (currentStep === 10 && selectedBrands.length === 0) {
      setCurrentStep(8);
      return;
    }
    prevStep();
  };

  const handleSkip = () => {
    if (!question?.optional) return;
    updateProfile({ [question.field]: null });
    setDirection("forward");
    nextStep();
  };

  // Redirect when done
  useEffect(() => {
    if (currentStep > TOTAL_BASE_STEPS) {
      router.push("/onboarding/summary");
    }
  }, [currentStep, router]);

  if (!question) return null;

  const displayStep = isBrandSizesStep
    ? `9.${brandSizeIndex + 1}`
    : currentStep;
  const totalDisplay = `${TOTAL_BASE_STEPS}`;

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => router.push("/")}
            className="text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors"
            aria-label="Exit quiz"
          >
            ✕ Exit
          </button>
          <span className="text-xs text-stone-400 font-medium">
            {isBrandSizesStep
              ? `Brand ${brandSizeIndex + 1} of ${selectedBrands.length}`
              : `Step ${currentStep} of ${totalDisplay}`}
          </span>
        </div>
        <ProgressBar
          current={
            isBrandSizesStep
              ? 9 + brandSizeIndex / selectedBrands.length
              : currentStep
          }
          total={TOTAL_BASE_STEPS}
        />
      </div>

      {/* Question */}
      <StepTransition
        stepKey={`${currentStep}-${brandSizeIndex}`}
        direction={direction}
      >
        <QuestionCard
          title={
            isBrandSizesStep
              ? `What size do you buy in ${currentBrand}?`
              : question.title
          }
          subtitle={
            isBrandSizesStep
              ? `Enter your usual size for ${currentBrand} — e.g. 32, M, L`
              : question.subtitle
          }
        >
          <QuestionInput
            question={question}
            value={localValue}
            onChange={setLocalValue}
            currentBrand={currentBrand}
            isBrandSizes={isBrandSizesStep}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-3 text-sm text-red-500"
            >
              {error}
            </motion.p>
          )}
        </QuestionCard>
      </StepTransition>

      {/* Actions */}
      <div className="mt-auto pt-6">
        <MobileBottomCTA
          onContinue={handleContinue}
          onBack={currentStep > 1 ? handleBack : undefined}
          continueLabel={
            isBrandSizesStep && brandSizeIndex < selectedBrands.length - 1
              ? "Next Brand"
              : currentStep === TOTAL_BASE_STEPS
              ? "See My Fit Profile"
              : "Continue"
          }
          showSkip={question.optional}
          onSkip={handleSkip}
        />
      </div>
    </div>
  );
}

// ─── Sub-component for rendering each question type ─────────────────────────

interface QuestionInputProps {
  question: (typeof QUIZ_QUESTIONS)[0];
  value: string | number | string[] | null;
  onChange: (v: string | number | string[] | null) => void;
  currentBrand: string | null;
  isBrandSizes: boolean;
}

function QuestionInput({
  question,
  value,
  onChange,
  currentBrand,
  isBrandSizes,
}: QuestionInputProps) {
  if (isBrandSizes) {
    return (
      <input
        type="text"
        value={String(value || "")}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Your size in ${currentBrand}`}
        className="w-full px-4 py-4 rounded-2xl border-2 border-stone-200 bg-white text-stone-900 text-base focus:border-indigo-400 focus:outline-none transition-colors"
        autoFocus
        aria-label={`Size in ${currentBrand}`}
      />
    );
  }

  if (question.type === "dropdown") {
    return (
      <select
        value={String(value || "")}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-4 rounded-2xl border-2 border-stone-200 bg-white text-stone-900 text-base focus:border-indigo-400 focus:outline-none transition-colors cursor-pointer"
        aria-label={question.title}
      >
        <option value="">Select…</option>
        {question.options?.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  if (question.type === "number") {
    return (
      <div className="space-y-3">
        <div className="relative">
          <input
            type="number"
            value={value === null || value === "" ? "" : String(value)}
            onChange={(e) =>
              onChange(e.target.value === "" ? "" : Number(e.target.value))
            }
            placeholder={question.placeholder || "Enter value"}
            className="w-full px-4 py-4 rounded-2xl border-2 border-stone-200 bg-white text-stone-900 text-base focus:border-indigo-400 focus:outline-none transition-colors"
            aria-label={question.title}
            min={1}
            max={500}
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 text-sm font-medium">
            kg
          </span>
        </div>
      </div>
    );
  }

  if (question.type === "single-select") {
    return (
      <div className="space-y-2.5">
        {question.options?.map((opt) => {
          const isSelected = value === opt;
          return (
            <motion.button
              key={opt}
              onClick={() => onChange(opt)}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl border-2 text-left text-base font-medium transition-all duration-200 ${
                isSelected
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
              }`}
              aria-pressed={isSelected}
            >
              <span>{opt}</span>
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center"
                >
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    );
  }

  if (question.type === "multi-select") {
    return (
      <MultiSelect
        options={DENIM_BRANDS}
        selected={(value as string[]) || []}
        onChange={onChange as (v: string[]) => void}
      />
    );
  }

  return null;
}
