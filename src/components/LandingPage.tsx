
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Compass,
  Ear,
  Eye,
  GraduationCap,
  Hand,
  Lightbulb,
  Menu,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';

type LandingPageProps = {
  onStart: () => void;
};

const categories = [
  {
    number: '01',
    icon: Eye,
    title: 'Visual',
    subtitle: 'The Visual Learner',
    description:
      'Memahami informasi lebih mudah melalui gambar, warna, diagram, dan ilustrasi.',
    tags: ['Mind Mapping', 'Infografis', 'Video'],
    color: 'blue',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    number: '02',
    icon: Ear,
    title: 'Auditori',
    subtitle: 'The Auditory Learner',
    description:
      'Lebih nyaman menyerap informasi melalui suara, percakapan, dan diskusi.',
    tags: ['Diskusi', 'Podcast', 'Audio'],
    color: 'purple',
    bg: 'bg-purple-50',
    iconColor: 'text-purple-600',
    border: 'border-purple-100',
  },
  {
    number: '03',
    icon: Hand,
    title: 'Kinestetik',
    subtitle: 'The Kinesthetic Learner',
    description:
      'Belajar lebih menyenangkan melalui pengalaman, aktivitas, dan praktik langsung.',
    tags: ['Praktik', 'Eksperimen', 'Simulasi'],
    color: 'orange',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
    border: 'border-orange-100',
  },
];

const steps = [
  {
    number: '01',
    icon: BrainCircuit,
    title: 'Jawab 8 pertanyaan',
    description:
      'Ceritakan kebiasaan dan preferensi belajarmu melalui kuis singkat.',
  },
  {
    number: '02',
    icon: Target,
    title: 'Kenali dirimu',
    description:
      'Isi nama dan email sebelum melihat hasil identifikasi gaya belajarmu.',
  },
  {
    number: '03',
    icon: Lightbulb,
    title: 'Temukan strategimu',
    description:
      'Dapatkan hasil dan tips belajar yang bisa kamu coba setiap hari.',
  },
];

export default function LandingPage({ onStart }: LandingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Menampilkan elemen ketika masuk ke area viewport saat halaman di-scroll.
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (typeof IntersectionObserver === 'undefined') {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  // Menandai menu navigasi sesuai section yang sedang terlihat.
  useEffect(() => {
    const sectionIds = ['home', 'categories', 'how-it-works'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    setMenuOpen(false);
  };

  // Navigasi dari pilihan gaya belajar di Hero ke kartu kategori terkait.
  const scrollToCategory = (title: string) => {
    document
      .getElementById(`category-${title.toLowerCase()}`)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-slate-900">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
              <BrainCircuit size={23} />
            </div>
            <div className="text-left">
              <span className="block text-xl font-extrabold tracking-tight">
                Belajar<span className="text-blue-600">Pas.</span>
              </span>
              <span className="block text-[10px] font-medium tracking-widest text-slate-400">
                KNOW YOUR LEARNING STYLE
              </span>
            </div>
          </button>

          <div className="hidden items-center gap-9 md:flex">
            <button
              onClick={() => scrollTo('home')}
              aria-current={activeSection === 'home' ? 'location' : undefined}
              className={`text-sm transition-colors duration-200 ${
                activeSection === 'home'
                  ? 'font-bold text-blue-600'
                  : 'font-medium text-slate-500 hover:text-blue-600'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => scrollTo('categories')}
              aria-current={activeSection === 'categories' ? 'location' : undefined}
              className={`text-sm transition-colors duration-200 ${
                activeSection === 'categories'
                  ? 'font-bold text-blue-600'
                  : 'font-medium text-slate-500 hover:text-blue-600'
              }`}
            >
              Gaya Belajar
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              aria-current={activeSection === 'how-it-works' ? 'location' : undefined}
              className={`text-sm transition-colors duration-200 ${
                activeSection === 'how-it-works'
                  ? 'font-bold text-blue-600'
                  : 'font-medium text-slate-500 hover:text-blue-600'
              }`}
            >
              Cara Kerja
            </button>
          </div>

          <div className="hidden md:block">
            <button
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Mulai Kuis <ArrowUpRight size={16} />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              <button
                onClick={() => scrollTo('home')}
                aria-current={activeSection === 'home' ? 'location' : undefined}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 ${
                  activeSection === 'home'
                    ? 'bg-blue-50 font-semibold text-blue-600'
                    : 'font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                Beranda
              </button>
              <button
                onClick={() => scrollTo('categories')}
                aria-current={activeSection === 'categories' ? 'location' : undefined}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 ${
                  activeSection === 'categories'
                    ? 'bg-blue-50 font-semibold text-blue-600'
                    : 'font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                Gaya Belajar
              </button>
              <button
                onClick={() => scrollTo('how-it-works')}
                aria-current={activeSection === 'how-it-works' ? 'location' : undefined}
                className={`rounded-lg px-3 py-2 text-left text-sm transition-colors duration-200 ${
                  activeSection === 'how-it-works'
                    ? 'bg-blue-50 font-semibold text-blue-600'
                    : 'font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                Cara Kerja
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onStart();
                }}
                className="rounded-full bg-blue-600 py-3 text-sm font-semibold text-white"
              >
                Mulai Kuis Sekarang
              </button>
            </div>
          </div>
        )}
      </header>

      <main>

        {/* HERO SECTION */}
        <section
          id="home"
          className="scroll-mt-24 relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:px-12 lg:pb-28"
        >
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

            {/* HERO TEXT */}
            <div className="animate-fade-in">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
                <Sparkles size={15} className="text-blue-600" />
                <span className="text-xs font-bold tracking-wide text-blue-700">
                  YOUR LEARNING JOURNEY STARTS HERE
                </span>
              </div>

              <h1 className="max-w-2xl text-4xl font-black leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Setiap Orang Punya Cara
                <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Belajar yang Berbeda.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
                Yuk, kenali kecenderungan gaya belajarmu! Temukan cara
                belajar yang paling nyaman dan eksplorasi potensimu
                bersama BelajarPas.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={onStart}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-bold text-white shadow-xl shadow-blue-600/25 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-600/30"
                >
                  Mulai Kuis Gratis
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <button
                  onClick={() => scrollTo('how-it-works')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-4 font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
                >
                  <Compass size={18} />
                  Pelajari Lebih Lanjut
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Gratis
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={17} className="text-blue-500" />
                  Hanya 2–3 menit
                </span>
                <span className="flex items-center gap-2">
                  <Zap size={17} className="text-amber-500" />
                  Hasil langsung
                </span>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-lg lg:ml-auto" data-reveal="right">

              <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-blue-200/50 blur-2xl" />
              <div className="absolute -right-8 bottom-10 h-32 w-32 rounded-full bg-purple-200/60 blur-2xl" />

              <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-blue-900/10 sm:p-7">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      BelajarPas Insight
                    </p>
                    <h3 className="mt-2 text-xl font-extrabold text-slate-900">
                      Discover Your Style!
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <BrainCircuit size={26} />
                  </div>
                </div>

                <div className="mt-7 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-100">
                      YOUR LEARNING PROFILE
                    </span>
                    <Sparkles size={19} />
                  </div>
                  <p className="mt-5 text-3xl font-black">
                    Learn Your Way.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">
                    Understand how you learn and discover new possibilities.
                  </p>

                  <div className="mt-7 flex items-end gap-2">
                    <div className="h-2 w-12 rounded-full bg-white" />
                    <div className="h-2 w-8 rounded-full bg-white/50" />
                    <div className="h-2 w-8 rounded-full bg-white/50" />
                    <span className="ml-auto text-xs font-medium text-blue-100">
                      3 Learning Styles
                    </span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-4 text-sm font-bold text-slate-800">
                    Explore your learning preferences
                  </p>

                  <div className="space-y-3">
                    {[
                      {
                        icon: Eye,
                        title: 'Visual',
                        desc: 'See and understand',
                        bg: 'bg-blue-50',
                        color: 'text-blue-600',
                      },
                      {
                        icon: Ear,
                        title: 'Auditori',
                        desc: 'Listen and remember',
                        bg: 'bg-purple-50',
                        color: 'text-purple-600',
                      },
                      {
                        icon: Hand,
                        title: 'Kinestetik',
                        desc: 'Do and experience',
                        bg: 'bg-orange-50',
                        color: 'text-orange-600',
                      },
                    ].map((item) => (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => scrollToCategory(item.title)}
                        className="group flex w-full items-center gap-4 rounded-xl border border-slate-100 p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-slate-50 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                        aria-label={`Lihat kategori gaya belajar ${item.title}`}
                      >
                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110`}>
                          <item.icon size={21} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-400">
                            {item.desc}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="ml-auto text-slate-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                          size={18}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-slate-50 py-3 text-xs font-semibold text-slate-500">
                  <Sparkles size={14} className="text-purple-500" />
                  Your journey to smarter learning starts here.
                </div>
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute -right-3 top-20 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Simple & Easy
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Start in 2 minutes
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white bg-white p-4 shadow-xl sm:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Know Yourself
                  </p>
                  <p className="text-[10px] text-slate-400">
                    Learn with confidence
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INFORMATION */}
        <section className="border-y border-slate-100 bg-white px-5 py-9 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-slate-100" data-reveal>
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900 sm:text-3xl">
                08
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                Pertanyaan
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900 sm:text-3xl">
                03
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                Gaya Belajar
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900 sm:text-3xl">
                2–3
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                Menit Saja
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORY SECTION */}
        <section
          id="categories"
          className="scroll-mt-24 bg-slate-50 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
                Explore Your Potential
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Kenali 3 Gaya Belajar
                <span className="block text-blue-600">yang Berbeda</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
                Setiap orang memiliki preferensi dalam memahami informasi.
                Yuk, eksplorasi tiga kecenderungan gaya belajar berikut!
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {categories.map((item) => (
                <div
                  key={item.title}
                  id={`category-${item.title.toLowerCase()}`}
                  data-reveal
                  data-delay={String((Number(item.number) - 1) * 120)}
                  className={`group relative overflow-hidden rounded-3xl border ${item.border} bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.iconColor} transition duration-300 group-hover:scale-110`}>
                      <item.icon size={27} />
                    </div>
                    <span className="text-sm font-bold text-slate-200">
                      {item.number}
                    </span>
                  </div>

                  <p className={`mt-7 text-xs font-bold uppercase tracking-widest ${item.iconColor}`}>
                    {item.subtitle}
                  </p>
                  <h3 className="mt-2 text-2xl font-black text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={`pointer-events-none absolute -bottom-14 -right-10 h-36 w-36 rounded-full ${item.bg} opacity-50 blur-2xl transition group-hover:scale-150`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
                Easy Steps
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                Mulai dari Sini,
                <span className="block text-blue-600">Kenali Dirimu!</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
                Tidak perlu proses yang rumit. Cukup ikuti tiga langkah
                sederhana untuk mengenali preferensi belajarmu.
              </p>
            </div>

            <div className="relative mt-16 grid gap-10 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.number} data-reveal data-delay={String(index * 120)} className="relative text-center">
                  <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600">
                    <step.icon size={32} />
                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-lg">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>

                  {index !== 2 && (
                    <div className="absolute right-[-30px] top-10 hidden text-slate-200 md:block">
                      <ArrowRight size={26} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 px-7 py-16 text-center sm:px-12 sm:py-20" data-reveal>

            <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border-[50px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-36 -right-20 h-80 w-80 rounded-full border-[60px] border-white/5" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                <Sparkles size={27} />
              </div>

              <h2 className="mt-7 text-3xl font-black leading-tight text-white sm:text-4xl">
                Siap Menemukan Cara Belajar Terbaikmu?
              </h2>

              <p className="mt-5 text-sm leading-7 text-blue-100 sm:text-base">
                Kenali preferensi belajarmu sekarang dan temukan strategi
                yang bisa membantumu belajar dengan lebih nyaman.
              </p>

              <button
                onClick={onStart}
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-blue-50"
              >
                Mulai Kuis Sekarang
                <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
              </button>

              <p className="mt-5 text-xs font-medium text-blue-100">
                Gratis · 8 pertanyaan · Hasil langsung
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-slate-50 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 md:flex-row">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
              <BrainCircuit size={22} />
            </div>
            <div>
              <p className="text-lg font-extrabold">
                Belajar<span className="text-blue-600">Pas.</span>
              </p>
              <p className="text-[10px] font-medium tracking-widest text-slate-400">
                LEARN YOUR WAY
              </p>
            </div>
          </div>

          <p className="max-w-md text-center text-xs leading-6 text-slate-400 md:text-left">
            BelajarPas adalah kuis pengenalan preferensi belajar untuk
            membantu pelajar mengeksplorasi cara belajar yang nyaman.
          </p>

          <p className="text-xs font-medium text-slate-400">
            © {new Date().getFullYear()} BelajarPas. Cahya Purnama Aji.
          </p>
        </div>
      </footer>
    </div>
  );
}
