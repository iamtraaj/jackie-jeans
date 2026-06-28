"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFitStore } from "@/store/fitStore";

export default function HomePage() {
  const router = useRouter();
  const { setFlowType, resetStore } = useFitStore();

  const handleStart = (type: "manual" | "voice") => {
    resetStore();
    setFlowType(type);
    router.push(`/onboarding/${type}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-stone-50 via-indigo-50/30 to-stone-50 pointer-events-none" />

      <div className="relative flex-1 flex flex-col justify-between max-w-md mx-auto w-full px-6 py-12">
        {/* Logo mark */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-xl bg-stone-900 flex items-center justify-center">
            <span className="text-white text-xs font-black tracking-tight">
              JJ
            </span>
          </div>
          <span className="text-sm font-semibold text-stone-600 tracking-wide">
            Jackie Jeans
          </span>
        </motion.div>

        {/* Hero */}
        <div className="flex-1 flex flex-col justify-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-600 tracking-wide uppercase mb-6">
                Smart Fit Quiz
              </span>
            </div>

            <h1
              className="text-4xl font-bold text-stone-900 leading-[1.1] mb-5"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Find Your{" "}
              <span className="italic text-indigo-600">Perfect Fit</span>
            </h1>

            <p className="text-stone-500 text-lg leading-relaxed mb-2">
              Answer a few questions and we&apos;ll recommend jeans that fit you
              perfectly.
            </p>

            <p className="text-stone-400 text-sm">
              Takes about 2 minutes · No account needed
            </p>
          </motion.div>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-2 mt-8"
          >
            {["10 questions", "Personalised results", "Free"].map((feat) => (
              <span
                key={feat}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-stone-200 text-stone-500 shadow-sm"
              >
                {feat}
              </span>
            ))}
          </motion.div>
        </div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-3"
        >
          <button
            onClick={() => handleStart("manual")}
            className="w-full py-4 px-6 rounded-2xl bg-stone-900 text-white text-base font-semibold hover:bg-stone-800 transition-all duration-200 shadow-card active:scale-[0.98]"
            aria-label="Start the fit quiz manually"
          >
            Start Manually
          </button>

          <button
            onClick={() => handleStart("voice")}
            className="w-full py-4 px-6 rounded-2xl bg-white text-stone-800 text-base font-semibold border-2 border-stone-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200 shadow-soft active:scale-[0.98] flex items-center justify-center gap-3"
            aria-label="Start voice-guided fit quiz with a stylist"
          >
            <span className="text-xl">🎙️</span>
            Talk To A Stylist
          </button>

          <p className="text-center text-xs text-stone-400 pt-1">
            Voice uses your microphone for a hands-free experience
          </p>
        </motion.div>
      </div>
    </div>
  );
}
