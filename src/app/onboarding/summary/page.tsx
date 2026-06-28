"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFitStore } from "@/store/fitStore";
import { FitProfile } from "@/types/fit";

interface ProfileRow {
  label: string;
  value: string;
  field: keyof FitProfile;
  editStep: number;
}

function ProfileField({
  label,
  value,
  onEdit,
  index,
}: {
  label: string;
  value: string;
  onEdit: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center justify-between py-3.5 border-b border-stone-100 last:border-0"
    >
      <div>
        <p className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-0.5">
          {label}
        </p>
        <p className="text-sm font-semibold text-stone-800">{value}</p>
      </div>
      <button
        onClick={onEdit}
        className="text-xs text-indigo-500 font-medium hover:text-indigo-700 transition-colors px-2 py-1"
        aria-label={`Edit ${label}`}
      >
        Edit
      </button>
    </motion.div>
  );
}

export default function SummaryPage() {
  const router = useRouter();
  const { profile, setCurrentStep, flowType } = useFitStore();

  const handleEdit = (step: number) => {
    setCurrentStep(step);
    router.push(`/onboarding/${flowType === "voice" ? "manual" : "manual"}`);
  };

  const rows: { label: string; value: string; step: number }[] = [
    {
      label: "Height",
      value: profile.height || "—",
      step: 1,
    },
    {
      label: "Weight",
      value: profile.weight != null ? `${profile.weight} kg` : "Skipped",
      step: 2,
    },
    {
      label: "Waist",
      value: profile.waist != null ? `${profile.waist}"` : "—",
      step: 3,
    },
    {
      label: "Hips",
      value: profile.hips != null ? `${profile.hips}"` : "—",
      step: 4,
    },
    {
      label: "Waist Fit",
      value: profile.waistFit || "—",
      step: 5,
    },
    {
      label: "Rise",
      value: profile.rise || "—",
      step: 6,
    },
    {
      label: "Thigh Fit",
      value: profile.thighFit || "—",
      step: 7,
    },
    {
      label: "Brands",
      value:
        profile.brands && profile.brands.length > 0
          ? profile.brands.join(", ")
          : "None selected",
      step: 8,
    },
    {
      label: "Brand Sizes",
      value:
        profile.brandSizes && Object.keys(profile.brandSizes).length > 0
          ? Object.entries(profile.brandSizes)
              .map(([b, s]) => `${b}: ${s}`)
              .join(" · ")
          : "—",
      step: 9,
    },
    {
      label: "Fit Frustration",
      value: profile.frustration || "—",
      step: 10,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto px-6 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-stone-900 flex items-center justify-center">
            <span className="text-white text-xs font-black">JJ</span>
          </div>
          <span className="text-sm font-semibold text-stone-600">
            Jackie Jeans
          </span>
        </div>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600 mb-4">
          ✓ Profile Complete
        </span>

        <h1 className="text-2xl font-bold text-stone-900 mb-2">
          Your Fit Profile
        </h1>
        <p className="text-stone-500 text-sm">
          Review your answers before we find your perfect fit.
        </p>
      </motion.div>

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl p-6 shadow-card border border-stone-100 mb-6"
      >
        {rows.map((row, i) => (
          <ProfileField
            key={row.label}
            label={row.label}
            value={row.value}
            onEdit={() => handleEdit(row.step)}
            index={i}
          />
        ))}
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-3"
      >
        <button
          onClick={() => router.push("/onboarding/complete")}
          className="w-full py-4 px-6 rounded-2xl bg-stone-900 text-white text-base font-semibold hover:bg-stone-800 transition-all shadow-card active:scale-[0.98]"
        >
          Find My Perfect Jeans →
        </button>

        <button
          onClick={() => router.push("/")}
          className="w-full py-3.5 px-6 rounded-2xl text-sm font-medium text-stone-500 hover:text-stone-700 transition-colors"
        >
          Start Over
        </button>
      </motion.div>
    </div>
  );
}
