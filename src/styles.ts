import type { StyleKey } from '@/quizData';

export const STYLE_THEME: Record<
  StyleKey,
  { text: string; bg: string; bgSoft: string; border: string; gradient: string; bar: string }
> = {
  visual: {
    text: 'text-sky-600',
    bg: 'bg-sky-500',
    bgSoft: 'bg-sky-50',
    border: 'border-sky-200',
    gradient: 'from-sky-500 to-sky-400',
    bar: 'bg-sky-500',
  },
  auditori: {
    text: 'text-violet-600',
    bg: 'bg-violet-500',
    bgSoft: 'bg-violet-50',
    border: 'border-violet-200',
    gradient: 'from-violet-500 to-purple-400',
    bar: 'bg-violet-500',
  },
  kinestetik: {
    text: 'text-indigo-600',
    bg: 'bg-indigo-500',
    bgSoft: 'bg-indigo-50',
    border: 'border-indigo-200',
    gradient: 'from-indigo-500 to-indigo-400',
    bar: 'bg-indigo-500',
  },
};
