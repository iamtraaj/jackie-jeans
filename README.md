# Jackie Jeans Smart Fit Onboarding

A premium mobile-first onboarding experience that guides users through a personalised denim fit quiz — available in both manual and AI voice modes.

## Features

- **Manual Onboarding** — Step-by-step quiz with animated transitions, validation, and back navigation
- **Voice Onboarding** — Real voice-to-voice experience using Web Speech API (recognition + synthesis)
- **Smart Speech Parsing** — Converts natural speech to structured data ("five foot eight" → 5'8")
- **Persistent State** — Zustand store with localStorage persistence
- **Summary Screen** — Editable profile review before completion
- **Redirect** — Auto-redirects to https://jackie-jeans.vercel.app/ after completion

## Tech Stack

- **Next.js 15** App Router
- **TypeScript** (strict mode)
- **Tailwind CSS**
- **Framer Motion** for animations
- **Zustand** for state management
- **Web Speech API** for voice recognition and synthesis

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment on Vercel

1. Push the project to a GitHub/GitLab/Bitbucket repository
2. Import the repository in [vercel.com](https://vercel.com)
3. Vercel auto-detects Next.js — click **Deploy**
4. No environment variables required

Or deploy directly via CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing screen
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   └── onboarding/
│       ├── manual/page.tsx         # Manual quiz flow
│       ├── voice/page.tsx          # Voice quiz flow
│       ├── summary/page.tsx        # Profile review
│       └── complete/page.tsx       # Completion + redirect
├── components/
│   ├── ProgressBar.tsx
│   ├── QuestionCard.tsx
│   ├── VoiceAssistant.tsx
│   ├── MultiSelect.tsx
│   ├── StepTransition.tsx
│   └── MobileBottomCTA.tsx
├── store/
│   └── fitStore.ts                 # Zustand store
├── data/
│   └── quiz.ts                     # Quiz questions & options
├── hooks/
│   ├── useSpeechRecognition.ts
│   ├── useSpeechSynthesis.ts
│   └── speechParsing.ts
└── types/
    └── fit.ts
```

## Quiz Flow

The quiz collects 10 data points:

1. Height (dropdown: 4'10" – 6'2")
2. Weight (number, optional)
3. Waist measurement (dropdown: 24"–52")
4. Hip measurement (dropdown: 32"–60")
5. Waist fit preference (Snug / Slightly relaxed / Relaxed)
6. Rise preference (High / Mid / Low)
7. Thigh fit (Fitted / Relaxed / Loose)
8. Brands purchased (multi-select from 18 brands)
9. Size per brand (dynamic sub-steps)
10. Fit frustration (single-select)

## Voice Mode Notes

- Voice mode uses the **Web Speech API**, which requires a Chromium-based browser (Chrome, Edge, Brave)
- A fallback UI is shown on unsupported browsers with a link to manual mode
- Speech synthesis uses the best available English voice automatically

## Browser Support

| Feature | Chrome | Safari | Firefox |
|---------|--------|--------|---------|
| Manual flow | ✓ | ✓ | ✓ |
| Voice flow | ✓ | Partial | ✗ |

## License

Built for the Jackie Jeans Smart Fit Hackathon.
