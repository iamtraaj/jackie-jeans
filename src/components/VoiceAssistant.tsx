"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

interface VoiceAssistantProps {
  question: string;
  isListening: boolean;
  isSpeaking: boolean;
  transcript: string;
  onMicClick: () => void;
  onSkip: () => void;
  onRetry: () => void;
  statusMessage?: string;
}

function WaveBar({ delay }: { delay: number }) {
  return (
    <motion.div
      className="w-1 rounded-full bg-indigo-400"
      animate={{
        height: ["8px", "32px", "8px"],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export function VoiceAssistant({
  question,
  isListening,
  isSpeaking,
  transcript,
  onMicClick,
  onSkip,
  onRetry,
  statusMessage,
}: VoiceAssistantProps) {
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Question bubble */}
      <motion.div
        className="w-full bg-white rounded-3xl p-5 shadow-card border border-stone-100"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex gap-3 items-start">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">JJ</span>
          </div>
          <p className="text-stone-800 font-medium leading-relaxed text-base">
            {question}
          </p>
        </div>
      </motion.div>

      {/* Waveform / Mic state */}
      <div className="flex flex-col items-center gap-4">
        {/* Voice waveform animation */}
        <div className="h-12 flex items-center gap-1">
          {isListening ? (
            [0, 0.1, 0.2, 0.3, 0.4].map((delay, i) => (
              <WaveBar key={i} delay={delay} />
            ))
          ) : isSpeaking ? (
            [0, 0.15, 0.05, 0.2, 0.1].map((delay, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-indigo-300"
                animate={{
                  height: ["6px", "20px", "6px"],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay,
                  ease: "easeInOut",
                }}
              />
            ))
          ) : (
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-1 h-2 rounded-full bg-stone-200"
                />
              ))}
            </div>
          )}
        </div>

        {/* Mic button */}
        <motion.button
          onClick={onMicClick}
          whileTap={{ scale: 0.93 }}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
            isListening
              ? "bg-red-500 shadow-red-200"
              : isSpeaking
              ? "bg-stone-300 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
          }`}
          disabled={isSpeaking}
          aria-label={isListening ? "Stop listening" : "Start speaking"}
        >
          {isListening && (
            <motion.div
              className="absolute inset-0 rounded-full bg-red-400 opacity-30"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          <MicIcon active={isListening} />
        </motion.button>

        {/* Status text */}
        <AnimatePresence mode="wait">
          <motion.p
            key={statusMessage || (isListening ? "listening" : isSpeaking ? "speaking" : "idle")}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-sm font-medium text-stone-500"
          >
            {statusMessage || (isListening
              ? "Listening..."
              : isSpeaking
              ? "Speaking..."
              : "Tap mic to answer")}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Transcript caption */}
      <AnimatePresence>
        {transcript && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full bg-stone-50 rounded-2xl px-4 py-3 border border-stone-100"
          >
            <p className="text-sm text-stone-400 mb-1 font-medium">
              You said:
            </p>
            <p className="text-sm text-stone-700 italic">&ldquo;{transcript}&rdquo;</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action buttons */}
      <div className="flex gap-3 w-full">
        <button
          onClick={onRetry}
          className="flex-1 py-3 rounded-2xl text-sm font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
          aria-label="Retry this question"
        >
          Retry
        </button>
        <button
          onClick={onSkip}
          className="flex-1 py-3 rounded-2xl text-sm font-medium text-stone-500 hover:text-stone-700 transition-colors"
          aria-label="Skip this question"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

function MicIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="2" width="6" height="11" rx="3" />
      {active ? (
        <>
          <path d="M5 10a7 7 0 0014 0" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </>
      ) : (
        <>
          <path d="M5 10a7 7 0 0014 0" />
          <line x1="12" y1="19" x2="12" y2="22" />
          <line x1="8" y1="22" x2="16" y2="22" />
        </>
      )}
    </svg>
  );
}
