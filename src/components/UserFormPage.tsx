
import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';

type UserFormPageProps = {
  onSubmit: (name: string, email: string) => void;
  onBack: () => void;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function UserFormPage({ onSubmit, onBack }: UserFormPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const fieldClasses = (hasError?: string) =>
    `w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-4 sm:text-base ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-200 focus:border-blue-500 focus:ring-blue-100'
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const next: typeof errors = {};

    if (!name.trim()) {
      next.name = 'Nama lengkap wajib diisi.';
    }

    if (!email.trim()) {
      next.email = 'Email wajib diisi.';
    } else if (!EMAIL_RE.test(email.trim())) {
      next.email = 'Format email tidak valid.';
    }

    setErrors(next);

    if (Object.keys(next).length === 0) {
      onSubmit(name.trim(), email.trim());
    }
  };

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-12 animate-fade-in">
      <section className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-xl shadow-slate-200/60">
        {/* Header decoration */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-600 to-violet-600 px-6 py-8 text-white sm:px-9 sm:py-10">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur-sm">
              <ClipboardCheck className="h-7 w-7" />
            </div>

            <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-blue-50">
              TAHAP TERAKHIR
            </span>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hasil kuismu hampir siap!
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-100 sm:text-base">
              Lengkapi informasi berikut agar kami dapat menampilkan hasil analisis gaya belajarmu.
            </p>
          </div>
        </div>

        {/* Form content */}
        <div className="p-6 sm:p-9">
          <div className="mb-7 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-800">
                Informasi Pengguna
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Isi nama dan email dengan benar untuk melanjutkan ke halaman hasil kuis.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Nama Lengkap <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Masukkan nama lengkap"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClasses(errors.name)}
                />
              </div>

              {errors.name && (
                <p
                  id="name-error"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-500"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Alamat Email <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="nama@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClasses(errors.email)}
                />
              </div>

              {errors.email && (
                <p
                  id="email-error"
                  className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-500"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 active:translate-y-0 sm:text-base"
            >
              Lihat Hasil Kuis
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </form>

          <div className="my-6 border-t border-slate-100" />

          <button
            type="button"
            onClick={onBack}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Kuis
          </button>

          <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">
            Pastikan informasi yang kamu masukkan sudah benar sebelum melihat hasil kuis.
          </p>
        </div>
      </section>
    </main>
  );
}
