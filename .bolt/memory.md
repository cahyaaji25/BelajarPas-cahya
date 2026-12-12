# Project memory

## Product intent & audience

- **BelajarPas – Kuis Gaya Belajar**: interactive VQA (Visual/Auditori/Kinestetik) learning-style quiz web app for SMA students and university students.
- Flow: landing page → 8-question quiz (fixed question set, 3 options each mapped to V/A/K) → name+email form → result page. SPA navigation without reload.
- Scoring: 1 point per answer per category; highest score wins; ties produce combined results (e.g. "Visual & Auditori"). All 8 questions must be answered before continuing.
- Result page: personalized greeting, dominant category, score breakdown, category description, 3+ tailored study tips, "Ulangi Kuis" and "Kembali ke Beranda" buttons.
- No backend, database, external API, or auth — user data lives only in React state (in-memory). Keep it that way.

## Brand personality & voice

- Friendly, student-oriented, encouraging and light (education/self-discovery tone).
- Indonesian-language UI copy throughout; user requested copy is treated as canonical (headlines, labels, button text).

## Visual design & UX direction

- Palette: blue + purple + white; Poppins as the primary font.
- Modern, minimalist, rounded-card aesthetic with subtle transition animations; Lucide icons for decoration and logos.
- Quiz UX includes a progress bar; "Selanjutnya" disabled until current question is answered (enforces mandatory answers).
- Form validation shows inline error messages for empty fields and invalid email format.
- Responsive: comfortable on both desktop and mobile.

## Decisions, constraints & rationale

- Framework: Vite + React + Tailwind CSS; state managed via React hooks (`useState`).
- Tailwind + `lucide-react` only — no additional UI/icon packages (per global `.bolt/prompt` instructions); `@/` path alias for imports.
- All quiz questions, options, and scoring exactly as specified by user; fixed 8-question set, no backend.
- Build verified successfully.

## Open questions & assumptions

- No persistence: results are lost on refresh — assume this is acceptable (explicitly requested stateless).
- Combined-result display format (e.g. "Visual & Auditori") was chosen by assistant; user may want different tie-handling copy.
- Email collected but never sent/stored anywhere — assume purely for personalization/validation demo.