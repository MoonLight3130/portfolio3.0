# Haran Santhosh — Portfolio

Personal portfolio website for **Haran Santhosh** (Full-Stack Developer & Founder & CEO of PromptLogix, B.Tech CSE at MES Institute of Technology and Management).

## Features

- **Full-Screen Slide Navigation**: Smooth scroll-snap slides with a right-edge dot indicator and keyboard (`PageUp` / `PageDown` / Arrow) navigation.
- **Projects**: Featured flagship (**PromptLogix**) and grid projects (**Anzari Furniture**, **FIFA Prediction**) with detail modals.
- **Interactive Skills Arc**: Orbiting skill showcase across Languages, Frontend, Backend, Databases & Cloud, and Tools & Concepts.
- **Journey Timeline**: Wavy SVG milestone timeline with modal details.
- **Experience**: Chronological timeline covering freelance development and the PromptLogix founder role.
- **Certificates Book**: Interactive 3D hardcover book with certifications and a full-screen lightbox.
- **Contact & AI Buddy**: Validated contact form (Formspree + Gmail fallback), resume view/download, and an interactive **Haran AI** chat widget powered by Gemini.

## AI Buddy (Haran AI)

- Frontend: `src/components/AiBuddy.tsx` calls `POST /api/chat` with session conversation history.
- Backend: `api/chat.ts` uses the `@google/genai` SDK with `GEMINI_API_KEY` kept server-side only.
- Knowledge: the system prompt in `api/chat.ts` contains Haran's verified profile (resume + portfolio data). The local fallback lives in `src/lib/buddy.ts`.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Lucide React, React Icons

## Local Development

```bash
npm install
cp .env.example .env   # add your GEMINI_API_KEY
npm run dev
```

## Build

```bash
npm run build
```
