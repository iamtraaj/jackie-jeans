"use client";

import { motion } from "framer-motion";

interface MultiSelectProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

// Simple check icon as SVG to avoid lucide dependency issues
function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function MultiSelect({ options, selected, onChange }: MultiSelectProps) {
  const toggle = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((s) => s !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <motion.button
            key={option}
            onClick={() => toggle(option)}
            whileTap={{ scale: 0.97 }}
            className={`relative flex items-center gap-2 px-4 py-3 rounded-2xl border-2 text-left text-sm font-medium transition-all duration-200 ${
              isSelected
                ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
            }`}
            aria-pressed={isSelected}
          >
            <div
              className={`flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200 ${
                isSelected ? "bg-indigo-500 text-white" : "bg-stone-100"
              }`}
            >
              {isSelected && <CheckIcon />}
            </div>
            <span className="leading-tight">{option}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
