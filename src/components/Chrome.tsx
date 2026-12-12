
import { GraduationCap, Sparkles } from 'lucide-react';

type HeaderProps = {
  onHome: () => void;
};

export function Header({ onHome }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 shadow-sm shadow-slate-900/[0.02] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">

        {/* Brand - Klik untuk kembali ke Landing Page */}
        <button
          type="button"
          onClick={onHome}
          aria-label="Kembali ke halaman beranda"
          className="group flex items-center gap-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 rounded-xl"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-md shadow-blue-500/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/30">
            <GraduationCap className="h-6 w-6 text-white transition-transform duration-300 group-hover:-rotate-6" />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-blue-600">
            Belajar<span className="text-violet-600">Pas</span>
          </span>
        </button>

        {/* Brand tagline */}
        <div className="hidden items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-4 py-2 sm:flex">
          <Sparkles className="h-4 w-4 text-blue-600" />
          <span className="text-xs font-semibold text-blue-700">
            Temukan Gaya Belajarmu
          </span>
        </div>

      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/80 px-4 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-extrabold text-slate-700">
            Belajar<span className="text-violet-600">Pas</span>
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-400">
          Kenali gaya belajarmu, temukan cara belajar terbaikmu.
        </p>

        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Cahya Purnama Aji
        </p>

      </div>
    </footer>
  );
}
