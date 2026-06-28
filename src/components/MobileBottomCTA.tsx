"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MobileBottomCTAProps {
  onContinue: () => void;
  onBack?: () => void;
  continueLabel?: string;
  continueDisabled?: boolean;
  showSkip?: boolean;
  onSkip?: () => void;
  children?: ReactNode;
}

export function MobileBottomCTA({
  onContinue,
  onBack,
  continueLabel = "Continue",
  continueDisabled = false,
  showSkip = false,
  onSkip,
}: MobileBottomCTAProps) {
  return (
    <div className="mt-8 space-y-3">
      <motion.button
        onClick={onContinue}
        disabled={continueDisabled}
        whileTap={{ scale: continueDisabled ? 1 : 0.98 }}
        className={`w-full py-4 px-6 rounded-2xl text-base font-semibold transition-all duration-200 ${
          continueDisabled
            ? "bg-stone-100 text-stone-400 cursor-not-allowed"
            : "bg-stone-900 text-white hover:bg-stone-800 shadow-card active:shadow-none"
        }`}
        aria-label={continueLabel}
      >
        {continueLabel}
      </motion.button>

      <div className="flex gap-3">
        {onBack && (
          <motion.button
            onClick={onBack}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3.5 px-6 rounded-2xl text-sm font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
            aria-label="Go back"
          >
            Back
          </motion.button>
        )}

        {showSkip && onSkip && (
          <motion.button
            onClick={onSkip}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3.5 px-6 rounded-2xl text-sm font-medium text-stone-500 hover:text-stone-700 transition-colors"
            aria-label="Skip this question"
          >
            Skip
          </motion.button>
        )}
      </div>
    </div>
  );
}
