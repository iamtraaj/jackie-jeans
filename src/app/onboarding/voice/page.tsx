"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFitStore } from "@/store/fitStore";
import { DENIM_BRANDS, HEIGHTS, WAIST_SIZES, HIP_SIZES } from "@/data/quiz";
import { VoiceAssistant } from "@/components/VoiceAssistant";
import { useSpeechSynthesis } from "@/hooks/useSpeechSynthesis";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import {
  parseHeight,
  parseNumber,
  parseMeasurement,
  parseSingleChoice,
  parseMultiBrands,
  isSkip,
} from "@/hooks/speechParsing";
import { FitProfile } from "@/types/fit";

const WAIST_FIT_OPTIONS = ["Snug", "Slightly relaxed", "Relaxed"];
const RISE_OPTIONS = ["High rise", "Mid rise", "Low rise"];
const THIGH_FIT_OPTIONS = ["Fitted", "Relaxed", "Loose"];
const FRUSTRATION_OPTIONS = [
  "Waist gap",
  "Hip tightness",
  "Wrong length",
  "Thigh fit",
  "Rise issues",
  "Other",
];

type VoiceStep =
  | "intro"
  | "height"
  | "weight"
  | "waist"
  | "hips"
  | "waistFit"
  | "rise"
  | "thighFit"
  | "brands"
  | "brandSizes"
  | "frustration"
  | "done";

const STEP_ORDER: VoiceStep[] = [
  "intro",
  "height",
  "weight",
  "waist",
  "hips",
  "waistFit",
  "rise",
  "thighFit",
  "brands",
  "brandSizes",
  "frustration",
  "done",
];

function stepToNumber(step: VoiceStep): number {
  const idx = STEP_ORDER.indexOf(step);
  if (step === "intro") return 0;
  if (step === "brandSizes") return 9;
  if (step === "done") return 10;
  return idx;
}

export default function VoiceOnboardingPage() {
  const router = useRouter();
  const { updateProfile, completeOnboarding } = useFitStore();
  const { speak, stop } = useSpeechSynthesis();

  const [voiceStep, setVoiceStep] = useState<VoiceStep>("intro");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Starting up…");
  const [transcript, setTranscript] = useState("");
  const [brandSizeIndex, setBrandSizeIndex] = useState(0);
  const [localBrands, setLocalBrands] = useState<string[]>([]);
  const [localBrandSizes, setLocalBrandSizes] = useState<Record<string, string>>({});
  const hasStarted = useRef(false);

  const speakAndListen = useCallback(
    async (text: string, afterSpeak?: () => void) => {
      setIsSpeaking(true);
      setStatusMessage("Speaking…");
      setTranscript("");
      await speak(text);
      setIsSpeaking(false);
      setStatusMessage("Tap mic to answer");
      afterSpeak?.();
    },
    [speak]
  );

  const handleResult = useCallback(
    (text: string) => {
      setTranscript(text);
      processAnswer(text);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [voiceStep, brandSizeIndex, localBrands]
  );

  const { isListening, startListening, stopListening, isSupported } =
    useSpeechRecognition({
      onResult: handleResult,
      onEnd: () => {},
    });

  const processAnswer = useCallback(
    async (text: string) => {
      stopListening();

      if (voiceStep === "height") {
        const h = parseHeight(text);
        if (h && HEIGHTS.includes(h)) {
          updateProfile({ height: h });
          await speakAndListen(`Perfect, I've got ${h}.`);
          setVoiceStep("weight");
          await speakAndListen(
            "What's your weight in kilograms? You can say skip if you prefer."
          );
          return;
        }
        await speakAndListen(
          "Sorry, I didn't catch that. Please say your height, like five foot eight."
        );
        return;
      }

      if (voiceStep === "weight") {
        if (isSkip(text)) {
          updateProfile({ weight: null });
          setVoiceStep("waist");
          await speakAndListen("No problem. What's your waist measurement in inches?");
          return;
        }
        const w = parseNumber(text);
        if (w && w > 20 && w < 300) {
          updateProfile({ weight: w });
          await speakAndListen(`Got it, ${w} kilograms.`);
          setVoiceStep("waist");
          await speakAndListen("What's your waist measurement in inches?");
          return;
        }
        await speakAndListen(
          "I didn't catch that. Please say a number, like sixty eight, or say skip."
        );
        return;
      }

      if (voiceStep === "waist") {
        const m = parseMeasurement(text);
        if (m && WAIST_SIZES.includes(m)) {
          updateProfile({ waist: m });
          await speakAndListen(`Great, ${m} inch waist.`);
          setVoiceStep("hips");
          await speakAndListen("And your hip measurement in inches?");
          return;
        }
        await speakAndListen(
          "Please say your waist size, like thirty two."
        );
        return;
      }

      if (voiceStep === "hips") {
        const m = parseMeasurement(text);
        if (m && HIP_SIZES.includes(m)) {
          updateProfile({ hips: m });
          await speakAndListen(`Got it, ${m} inch hips.`);
          setVoiceStep("waistFit");
          await speakAndListen(
            "How do you like jeans to fit at the waist? Snug, slightly relaxed, or relaxed?"
          );
          return;
        }
        await speakAndListen(
          "Please say your hip measurement, like forty."
        );
        return;
      }

      if (voiceStep === "waistFit") {
        const choice = parseSingleChoice(text, WAIST_FIT_OPTIONS);
        if (choice) {
          updateProfile({ waistFit: choice });
          await speakAndListen(`${choice}, noted.`);
          setVoiceStep("rise");
          await speakAndListen(
            "Where should the waistband sit? High rise, mid rise, or low rise?"
          );
          return;
        }
        await speakAndListen(
          "Please say snug, slightly relaxed, or relaxed."
        );
        return;
      }

      if (voiceStep === "rise") {
        const choice = parseSingleChoice(text, RISE_OPTIONS);
        if (choice) {
          updateProfile({ rise: choice });
          await speakAndListen(`${choice}, perfect.`);
          setVoiceStep("thighFit");
          await speakAndListen(
            "How should jeans fit through the thighs? Fitted, relaxed, or loose?"
          );
          return;
        }
        await speakAndListen(
          "Please say high rise, mid rise, or low rise."
        );
        return;
      }

      if (voiceStep === "thighFit") {
        const choice = parseSingleChoice(text, THIGH_FIT_OPTIONS);
        if (choice) {
          updateProfile({ thighFit: choice });
          await speakAndListen(`${choice} through the thighs.`);
          setVoiceStep("brands");
          await speakAndListen(
            "Which denim brands have you bought before? You can name a few, like Levi's, Wrangler, and Zara."
          );
          return;
        }
        await speakAndListen(
          "Please say fitted, relaxed, or loose."
        );
        return;
      }

      if (voiceStep === "brands") {
        const found = parseMultiBrands(text, DENIM_BRANDS);
        if (found.length > 0) {
          setLocalBrands(found);
          updateProfile({ brands: found });
          await speakAndListen(
            `Got it. I heard ${found.join(", ")}.`
          );
          if (found.length > 0) {
            setBrandSizeIndex(0);
            setVoiceStep("brandSizes");
            await speakAndListen(
              `What size do you buy in ${found[0]}?`
            );
          }
          return;
        }
        await speakAndListen(
          "I didn't recognise those brands. Please name some brands like Levi's or Wrangler, or say none."
        );
        return;
      }

      if (voiceStep === "brandSizes") {
        const currentBrand = localBrands[brandSizeIndex];
        if (text.trim()) {
          const size = text.trim();
          const newSizes = { ...localBrandSizes, [currentBrand]: size };
          setLocalBrandSizes(newSizes);
          updateProfile({ brandSizes: newSizes });

          if (brandSizeIndex < localBrands.length - 1) {
            const nextIdx = brandSizeIndex + 1;
            setBrandSizeIndex(nextIdx);
            await speakAndListen(
              `Great. What size do you buy in ${localBrands[nextIdx]}?`
            );
          } else {
            setVoiceStep("frustration");
            await speakAndListen(
              "Last question. What's your biggest fit frustration? Waist gap, hip tightness, wrong length, thigh fit, rise issues, or other?"
            );
          }
          return;
        }
        await speakAndListen(`Please tell me your size in ${currentBrand}.`);
        return;
      }

      if (voiceStep === "frustration") {
        const choice = parseSingleChoice(text, FRUSTRATION_OPTIONS);
        if (choice) {
          updateProfile({ frustration: choice });
          await speakAndListen(
            `Got it. ${choice} — we'll make sure your recommendation avoids that. Your fit profile is ready!`
          );
          completeOnboarding();
          setVoiceStep("done");
          router.push("/onboarding/summary");
          return;
        }
        await speakAndListen(
          "Please say one of: waist gap, hip tightness, wrong length, thigh fit, rise issues, or other."
        );
        return;
      }
    },
    [
      voiceStep,
      brandSizeIndex,
      localBrands,
      localBrandSizes,
      updateProfile,
      completeOnboarding,
      router,
      speakAndListen,
      stopListening,
    ]
  );

  // Kick off intro on mount
  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    (async () => {
      await speakAndListen(
        "Hi, I'm your Jackie Jeans fit stylist. I'll ask you a few questions to find your perfect fit."
      );
      setVoiceStep("height");
      await speakAndListen(
        "Let's start with your height. What's your height?"
      );
    })();
  }, [speakAndListen]);

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleRetry = async () => {
    stop();
    setTranscript("");
    const prompts: Record<VoiceStep, string> = {
      intro: "Hi! I'm your Jackie Jeans fit stylist.",
      height: "What's your height?",
      weight: "What's your weight? You can say skip.",
      waist: "What's your waist measurement in inches?",
      hips: "What's your hip measurement in inches?",
      waistFit: "Snug, slightly relaxed, or relaxed at the waist?",
      rise: "High rise, mid rise, or low rise?",
      thighFit: "Fitted, relaxed, or loose through the thighs?",
      brands: "Which denim brands have you bought before?",
      brandSizes: localBrands[brandSizeIndex]
        ? `What size do you buy in ${localBrands[brandSizeIndex]}?`
        : "What size?",
      frustration: "What's your biggest fit frustration?",
      done: "All done!",
    };
    await speakAndListen(prompts[voiceStep] || "Please repeat your answer.");
  };

  const handleSkip = async () => {
    const skippable: VoiceStep[] = ["weight"];
    if (skippable.includes(voiceStep)) {
      await processAnswer("skip");
    }
  };

  const currentNum = stepToNumber(voiceStep);
  const questionTexts: Record<VoiceStep, string> = {
    intro: "Welcome to Jackie Jeans",
    height: "What is your height?",
    weight: "What is your weight? (optional)",
    waist: "What is your waist measurement?",
    hips: "What is your hip measurement?",
    waistFit: "How do you like jeans to fit at the waist?",
    rise: "Where should the waistband sit?",
    thighFit: "How should jeans fit through the thighs?",
    brands: "Which denim brands have you bought before?",
    brandSizes: localBrands[brandSizeIndex]
      ? `What size do you buy in ${localBrands[brandSizeIndex]}?`
      : "What size do you buy?",
    frustration: "What's your biggest fit frustration?",
    done: "All done!",
  };

  if (!isSupported) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center space-y-4">
          <p className="text-2xl">🎙️</p>
          <h2 className="text-xl font-bold text-stone-900">
            Voice not supported
          </h2>
          <p className="text-stone-500">
            Your browser doesn&apos;t support speech recognition. Please use the manual flow.
          </p>
          <button
            onClick={() => router.push("/onboarding/manual")}
            className="w-full py-4 rounded-2xl bg-stone-900 text-white font-semibold"
          >
            Switch to Manual
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              stop();
              router.push("/");
            }}
            className="text-stone-400 hover:text-stone-600 text-sm font-medium transition-colors"
            aria-label="Exit voice quiz"
          >
            ✕ Exit
          </button>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-xs text-stone-400 font-medium">Voice Mode</span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-1 bg-stone-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full"
            animate={{
              width: `${Math.max(5, (currentNum / 10) * 100)}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-xs text-stone-400 mt-2 text-right">
          {currentNum > 0 ? `Step ${currentNum} of 10` : "Starting…"}
        </p>
      </div>

      {/* Main voice UI */}
      <div className="flex-1 flex flex-col justify-center">
        <VoiceAssistant
          question={questionTexts[voiceStep]}
          isListening={isListening}
          isSpeaking={isSpeaking}
          transcript={transcript}
          onMicClick={handleMicClick}
          onSkip={handleSkip}
          onRetry={handleRetry}
          statusMessage={statusMessage}
        />
      </div>

      {/* Switch to manual */}
      <div className="mt-8 text-center">
        <button
          onClick={() => {
            stop();
            router.push("/onboarding/manual");
          }}
          className="text-sm text-stone-400 hover:text-stone-600 transition-colors"
        >
          Switch to manual instead
        </button>
      </div>
    </div>
  );
}
