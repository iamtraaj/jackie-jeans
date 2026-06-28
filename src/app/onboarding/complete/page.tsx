"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFitStore } from "@/store/fitStore";

const REDIRECT_URL = "https://jackie-jeans.vercel.app/";

export default function CompletePage() {
  const router = useRouter();
  const { profile, completeOnboarding } = useFitStore();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    completeOnboarding();

    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "jackie-jeans-fit-profile",
        JSON.stringify(profile)
      );
      localStorage.setItem(
        "jackie-jeans-completed",
        new Date().toISOString()
      );
    }

    // Countdown
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          window.location.href = REDIRECT_URL;
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center max-w-md mx-auto px-6 py-12 text-center">
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mb-8"
      >
        <div className="relative w-24 h-24 mx-auto">
          {/* Outer ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-indigo-200"
            initial={{ scale: 0 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{ duration: 1, delay: 0.3, repeat: 2 }}
          />
          {/* Main circle */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shadow-lg">
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-3 mb-10"
      >
        <h1 className="text-3xl font-bold text-stone-900">
          Your Fit Profile Is Ready
        </h1>
        <p className="text-stone-500 leading-relaxed">
          We&apos;re taking you to Jackie Jeans to find your perfect pair.
        </p>
      </motion.div>

      {/* Profile summary chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap gap-2 justify-center mb-10"
      >
        {[
          profile.height && `Height: ${profile.height}`,
          profile.waist && `Waist: ${profile.waist}"`,
          profile.rise,
          profile.thighFit,
          profile.waistFit,
        ]
          .filter(Boolean)
          .map((chip) => (
            <span
              key={chip}
              className="px-3 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-medium text-stone-600"
            >
              {chip}
            </span>
          ))}
      </motion.div>

      {/* Redirect countdown */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="w-full space-y-3"
      >
        <button
          onClick={() => {
            window.location.href = REDIRECT_URL;
          }}
          className="w-full py-4 px-6 rounded-2xl bg-stone-900 text-white text-base font-semibold hover:bg-stone-800 transition-all shadow-card"
        >
          Continue Now →
        </button>

        <p className="text-sm text-stone-400">
          Redirecting automatically in {countdown}s…
        </p>
      </motion.div>
    </div>
  );
}
