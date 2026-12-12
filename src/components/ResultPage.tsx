
import {
  Award,
  Eye,
  Hand,
  Headphones,
  Home,
  RotateCcw,
  Sparkles,
  Target,
  Lightbulb,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

import { STYLE_INFO, type StyleKey } from '@/quizData';
import { STYLE_THEME } from '@/styles';

type ResultPageProps = {
  name: string;
  scores: Record<StyleKey, number>;
  dominant: StyleKey[];
  onRestart: () => void;
  onHome: () => void;
};

const CATEGORY_ICONS: Record<StyleKey, typeof Eye> = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Hand,
};

const CATEGORIES: StyleKey[] = [
  'visual',
  'auditori',
  'kinestetik',
];

export default function ResultPage({
  name,
  scores,
  dominant,
  onRestart,
  onHome,
}: ResultPageProps) {
  const firstName = name.trim().split(' ')[0] || name;
  const isCombination = dominant.length > 1;

  const descriptions = dominant.map((key) => ({
    key,
    info: STYLE_INFO[key],
  }));

  const tips = descriptions
    .flatMap(({ info }) => info.tips)
    .slice(0, 4);

  const totalScore = CATEGORIES.reduce(
    (total, key) => total + scores[key],
    0,
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto w-full max-w-3xl">

        {/* RESULT HERO */}
        <section
          className="result-hero relative mb-8 overflow-hidden rounded-2xl bg-blue-600 px-6 py-10 text-white sm:px-10 sm:py-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative text-center">

            <div className="result-award mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Award className="h-9 w-9" />
            </div>

            <div className="result-item mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-blue-50">
              <Sparkles className="h-3.5 w-3.5" />
              HASIL ANALISIS SELESAI
            </div>

            <p className="result-item mt-6 text-sm text-blue-100">
              Hasil tes gaya belajar untuk
            </p>

            <h1 className="result-item mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              {firstName}
            </h1>

            <div className="result-item mx-auto my-7 h-px max-w-24 bg-white/30" />

            <p className="result-item text-sm text-blue-100">
              Gaya belajar dominanmu adalah
            </p>

            <h2
              className="result-title mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl"
              aria-label={dominant
                .map((key) => STYLE_INFO[key].title)
                .join(' dan ')}
            >
              {dominant
                .map((key) => STYLE_INFO[key].title)
                .join(' & ')}
            </h2>

            <p className="result-item mx-auto mt-5 max-w-md text-sm leading-relaxed text-blue-100">
              {isCombination
                ? 'Kamu memiliki kombinasi gaya belajar. Artinya, terdapat lebih dari satu kecenderungan dalam caramu memahami informasi.'
                : 'Kenali karakteristik dan manfaatkan keunggulan gaya belajarmu untuk pengalaman belajar yang lebih efektif.'}
            </p>
          </div>
        </section>

        {/* SCORE SECTION */}
        <section className="result-section mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">

          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Target className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                Hasil Penilaian
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Distribusi skor setiap gaya belajar
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {CATEGORIES.map((key, index) => {
              const info = STYLE_INFO[key];
              const theme = STYLE_THEME[key];
              const score = scores[key];
              const Icon = CATEGORY_ICONS[key];
              const isDominant = dominant.includes(key);

              const percentage =
                totalScore > 0
                  ? (score / totalScore) * 100
                  : 0;

              return (
                <div
                  key={key}
                  className={`result-score rounded-xl border p-4 sm:p-5 ${
                    isDominant
                      ? `${theme.border} ${theme.bgSoft}`
                      : 'border-slate-100 bg-slate-50'
                  }`}
                  style={{
                    animationDelay: `${300 + index * 180}ms`,
                  }}
                >
                  <div className="flex items-center justify-between gap-3">

                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white ${
                          isDominant ? theme.bg : 'bg-slate-300'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">
                            {info.title}
                          </p>

                          {isDominant && (
                            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-blue-600">
                              DOMINAN
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {info.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p
                        className={`text-2xl font-bold ${
                          isDominant ? theme.text : 'text-slate-400'
                        }`}
                      >
                        {score}
                        <span className="ml-1 text-xs font-medium text-slate-400">
                          / 8
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Animated progress */}
                  <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className={`result-progress h-full rounded-full ${
                        isDominant ? theme.bar : 'bg-slate-300'
                      }`}
                      style={{
                        width: `${(score / 8) * 100}%`,
                        animationDelay: `${650 + index * 180}ms`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-right text-xs font-medium text-slate-500">
                    {Math.round(percentage)}% dari total skor
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-6 rounded-lg bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
            Hasil ini menunjukkan kecenderungan gaya belajar berdasarkan
            jawaban yang kamu pilih dalam kuis.
          </p>
        </section>

        {/* CHARACTERISTICS */}
        <section className="result-section mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Lightbulb className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                Kenali Gaya Belajarmu
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Karakteristik gaya belajar dominan
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {descriptions.map(({ key, info }, index) => {
              const Icon = CATEGORY_ICONS[key];
              const theme = STYLE_THEME[key];

              return (
                <article
                  key={key}
                  className="result-card rounded-xl border border-slate-100 bg-slate-50 p-5"
                  style={{
                    animationDelay: `${900 + index * 180}ms`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${theme.bgSoft} ${theme.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">
                      Karakteristik {info.title}
                    </h4>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {info.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* LEARNING TIPS */}
        <section className="result-section mb-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">
                Tips Belajar untukmu
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Cara mengoptimalkan proses belajarmu
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {tips.map((tip, index) => (
              <div
                key={`${index}-${tip}`}
                className="result-tip flex items-start gap-3 rounded-xl border border-slate-100 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                style={{
                  animationDelay: `${1200 + index * 150}ms`,
                }}
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-4 w-4" />
                </div>

                <p className="pt-1 text-sm leading-relaxed text-slate-700">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ACTION BUTTONS */}
        <section className="result-section rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Selanjutnya
            </p>

            <h3 className="mt-2 text-lg font-bold text-slate-900">
              Siap mengoptimalkan cara belajarmu?
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Kamu bisa mencoba kembali kuis atau kembali ke halaman utama.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onRestart}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
            >
              <RotateCcw className="h-4 w-4 transition-transform group-hover:-rotate-45" />
              Ulangi Kuis
            </button>

            <button
              type="button"
              onClick={onHome}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
            >
              <Home className="h-4 w-4" />
              Kembali ke Beranda
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>

        <p className="mt-7 text-center text-xs text-slate-400">
          BelajarPas · Kenali potensi dan temukan cara belajar terbaikmu.
        </p>
      </div>
    </main>
  );
}
