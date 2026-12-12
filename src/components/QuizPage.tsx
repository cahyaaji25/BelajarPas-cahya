
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QUESTIONS, type StyleKey } from '@/quizData';

type QuizPageProps = {
  step: number;
  answers: (StyleKey | null)[];
  onSelect: (questionIndex: number, choice: StyleKey) => void;
  onNext: () => void;
  onBack: () => void;
};

const CHOICE_LETTERS: Record<StyleKey, string> = {
  visual: 'A',
  auditori: 'B',
  kinestetik: 'C',
};

export default function QuizPage({
  step,
  answers,
  onSelect,
  onNext,
  onBack,
}: QuizPageProps) {
  const question = QUESTIONS[step];
  const current = answers[step];

  const answeredCount = answers.filter(Boolean).length;
  const progress = ((step + 1) / QUESTIONS.length) * 100;
  const isLast = step === QUESTIONS.length - 1;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-2xl">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                <span className="text-sm font-bold">B</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">
                BelajarPas
              </span>
            </div>

            <span className="text-xs font-medium text-slate-400 sm:text-sm">
              Tes gaya belajar
            </span>
          </div>

          {/* Progress */}
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              Pertanyaan {String(step + 1).padStart(2, '0')}
              <span className="font-normal text-slate-400">
                {' '}/ {String(QUESTIONS.length).padStart(2, '0')}
              </span>
            </p>

            <p className="text-sm font-medium text-blue-600">
              {Math.round(progress)}%
            </p>
          </div>

          <div
            className="h-1 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres pengerjaan kuis"
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <section key={step} className="animate-fade-in-up">
          <div className="mb-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              Kenali dirimu
            </p>

            <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
              {question.text}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Pilih jawaban yang paling sesuai dengan kebiasaanmu.
              Tidak ada jawaban benar atau salah.
            </p>
          </div>

          {/* Choices */}
          <div className="space-y-3">
            {question.choices.map((choice) => {
              const isSelected = current === choice.key;
              const letter = CHOICE_LETTERS[choice.key];

              return (
                <button
                  key={choice.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelect(step, choice.key)}
                  className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors duration-150 sm:p-5 ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-200 bg-white hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                    }`}
                  >
                    {letter}
                  </span>

                  <span
                    className={`flex-1 text-sm leading-relaxed sm:text-base ${
                      isSelected
                        ? 'font-semibold text-blue-900'
                        : 'font-medium text-slate-700'
                    }`}
                  >
                    {choice.label}
                  </span>

                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-9 flex items-center justify-between border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={onBack}
              disabled={step === 0}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!current}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isLast ? 'Lanjut ke formulir' : 'Selanjutnya'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {!current && (
            <p className="mt-3 text-center text-xs text-slate-400">
              Pilih salah satu jawaban untuk melanjutkan.
            </p>
          )}
        </section>

        {/* Footer information */}
        <div className="mt-12 flex items-center justify-between border-t border-slate-200 pt-5">
          <p className="text-xs text-slate-400">
            BelajarPas · Kenali cara belajarmu
          </p>
          <p className="text-xs text-slate-400">
            {answeredCount} / {QUESTIONS.length} terjawab
          </p>
        </div>

      </div>
    </main>
  );
}
