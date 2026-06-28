import { Question } from "@/types/fit";

export const HEIGHTS: string[] = [];
for (let feet = 4; feet <= 6; feet++) {
  const maxInches = feet === 6 ? 2 : 11;
  const minInches = feet === 4 ? 10 : 0;
  for (let inches = minInches; inches <= maxInches; inches++) {
    HEIGHTS.push(`${feet}'${inches}"`);
  }
}

export const WAIST_SIZES: number[] = Array.from(
  { length: 29 },
  (_, i) => i + 24
);
export const HIP_SIZES: number[] = Array.from(
  { length: 29 },
  (_, i) => i + 32
);

export const DENIM_BRANDS = [
  "Levi's",
  "Wrangler",
  "Lee",
  "Gap",
  "American Eagle",
  "Diesel",
  "Pepe Jeans",
  "Uniqlo",
  "Zara",
  "H&M",
  "Jack & Jones",
  "Flying Machine",
  "Spykar",
  "Calvin Klein",
  "Roadster",
  "Lee Cooper",
  "Tommy Hilfiger",
  "True Religion",
];

export const WAIST_FIT_OPTIONS = ["Snug", "Slightly relaxed", "Relaxed"];
export const RISE_OPTIONS = ["High rise", "Mid rise", "Low rise"];
export const THIGH_FIT_OPTIONS = ["Fitted", "Relaxed", "Loose"];
export const FRUSTRATION_OPTIONS = [
  "Waist gap",
  "Hip tightness",
  "Wrong length",
  "Thigh fit",
  "Rise issues",
  "Other",
];

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: "height",
    step: 1,
    type: "dropdown",
    title: "What is your height?",
    subtitle: "We'll use this to get your inseam right.",
    field: "height",
    options: HEIGHTS,
  },
  {
    id: "weight",
    step: 2,
    type: "number",
    title: "What is your weight?",
    subtitle: "This helps us refine the fit. Totally optional.",
    field: "weight",
    optional: true,
    placeholder: "e.g. 68",
  },
  {
    id: "waist",
    step: 3,
    type: "dropdown",
    title: "What's your waist measurement?",
    subtitle: "Measure around the narrowest part of your torso.",
    field: "waist",
    options: WAIST_SIZES.map((s) => `${s}"`),
  },
  {
    id: "hips",
    step: 4,
    type: "dropdown",
    title: "What's your hip measurement?",
    subtitle: "Measure around the fullest part of your hips.",
    field: "hips",
    options: HIP_SIZES.map((s) => `${s}"`),
  },
  {
    id: "waistFit",
    step: 5,
    type: "single-select",
    title: "How do you like jeans to fit at the waist?",
    subtitle: "Choose the feel that suits you best.",
    field: "waistFit",
    options: WAIST_FIT_OPTIONS,
  },
  {
    id: "rise",
    step: 6,
    type: "single-select",
    title: "Where should the waistband sit?",
    subtitle: "Pick your preferred rise.",
    field: "rise",
    options: RISE_OPTIONS,
  },
  {
    id: "thighFit",
    step: 7,
    type: "single-select",
    title: "How should jeans fit through the thighs?",
    subtitle: "This shapes the overall silhouette.",
    field: "thighFit",
    options: THIGH_FIT_OPTIONS,
  },
  {
    id: "brands",
    step: 8,
    type: "multi-select",
    title: "Which denim brands have you bought before?",
    subtitle: "Select all that apply — we'll use your sizing.",
    field: "brands",
    options: DENIM_BRANDS,
  },
  {
    id: "brandSizes",
    step: 9,
    type: "brand-sizes",
    title: "What size do you buy?",
    subtitle: "Tell us your size in each brand you selected.",
    field: "brandSizes",
  },
  {
    id: "frustration",
    step: 10,
    type: "single-select",
    title: "What's your biggest fit frustration?",
    subtitle: "We'll make sure your recommendation avoids this.",
    field: "frustration",
    options: FRUSTRATION_OPTIONS,
  },
];
