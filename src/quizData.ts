export type StyleKey = 'visual' | 'auditori' | 'kinestetik';

export type Choice = {
  key: StyleKey;
  label: string;
};

export type Question = {
  text: string;
  choices: Choice[];
};

export const QUESTIONS: Question[] = [
  {
    text: 'Ketika mempelajari materi baru, saya lebih suka:',
    choices: [
      { key: 'visual', label: 'Melihat gambar, diagram, atau video' },
      { key: 'auditori', label: 'Mendengarkan penjelasan orang lain' },
      { key: 'kinestetik', label: 'Langsung mencoba atau mempraktikkannya' },
    ],
  },
  {
    text: 'Ketika mengingat sesuatu, saya biasanya:',
    choices: [
      { key: 'visual', label: 'Mengingat bentuk, warna, atau tulisan' },
      { key: 'auditori', label: 'Mengingat suara atau percakapan' },
      { key: 'kinestetik', label: 'Mengingat pengalaman saat melakukannya' },
    ],
  },
  {
    text: 'Metode belajar yang paling saya sukai adalah:',
    choices: [
      { key: 'visual', label: 'Membaca catatan berwarna dan melihat mind map' },
      { key: 'auditori', label: 'Mendengarkan penjelasan atau berdiskusi' },
      { key: 'kinestetik', label: 'Mengerjakan latihan dan praktik langsung' },
    ],
  },
  {
    text: 'Ketika guru menjelaskan materi, saya lebih mudah memahami jika:',
    choices: [
      { key: 'visual', label: 'Ada presentasi, gambar, atau ilustrasi' },
      { key: 'auditori', label: 'Guru menjelaskan secara lisan dengan detail' },
      { key: 'kinestetik', label: 'Ada demonstrasi atau kegiatan praktik' },
    ],
  },
  {
    text: 'Ketika menghafal materi, saya biasanya:',
    choices: [
      { key: 'visual', label: 'Membuat catatan dan menandai bagian penting' },
      { key: 'auditori', label: 'Mengucapkan materi berulang kali' },
      { key: 'kinestetik', label: 'Sambil bergerak atau melakukan aktivitas' },
    ],
  },
  {
    text: 'Ketika mencari petunjuk suatu tempat, saya lebih suka:',
    choices: [
      { key: 'visual', label: 'Melihat peta atau gambar lokasi' },
      { key: 'auditori', label: 'Mendengarkan arahan secara langsung' },
      { key: 'kinestetik', label: 'Langsung menuju lokasi sambil mencoba memahami arah' },
    ],
  },
  {
    text: 'Aktivitas yang paling saya sukai ketika belajar kelompok adalah:',
    choices: [
      { key: 'visual', label: 'Membuat rangkuman visual atau presentasi' },
      { key: 'auditori', label: 'Berdiskusi dan bertukar pendapat' },
      { key: 'kinestetik', label: 'Melakukan simulasi atau praktik bersama' },
    ],
  },
  {
    text: 'Ketika menghadapi materi yang sulit, saya biasanya:',
    choices: [
      { key: 'visual', label: 'Mencari video, ilustrasi, atau diagram penjelasan' },
      { key: 'auditori', label: 'Meminta orang lain menjelaskan kembali' },
      { key: 'kinestetik', label: 'Mencoba mengerjakan soal atau praktik langsung' },
    ],
  },
];

export type StyleInfo = {
  key: StyleKey;
  title: string;
  tagline: string;
  description: string;
  tips: string[];
};

export const STYLE_INFO: Record<StyleKey, StyleInfo> = {
  visual: {
    key: 'visual',
    title: 'Visual',
    tagline: 'Belajar lewat gambar dan warna',
    description:
      'Kamu cenderung mudah memahami informasi melalui gambar, diagram, warna, dan ilustrasi. Materi akan lebih melekat jika kamu bisa "melihat" susunannya, misalnya lewat mind map, catatan berwarna, atau video penjelasan.',
    tips: [
      'Ubah catatanmu menjadi mind map atau diagram agar mudah diingat.',
      'Gunakan stabilo berwarna untuk menandai poin-poin penting.',
      'Cari video penjelasan atau infografis sebelum membaca teks panjang.',
    ],
  },
  auditori: {
    key: 'auditori',
    title: 'Auditori',
    tagline: 'Belajar lewat suara dan diskusi',
    description:
      'Kamu cenderung mudah memahami informasi melalui suara, diskusi, dan penjelasan verbal. Materi lebih melekat ketika kamu mendengarnya, mengucapkannya, atau membahasnya bersama orang lain.',
    tips: [
      'Baca catatanmu dengan suara keras atau rekam lalu diputar ulang.',
      'Bentuk kelompok belajar dan biasakan berdiskusi materi.',
      'Dengarkan podcast atau rekaman materi saat perjalanan atau istirahat.',
    ],
  },
  kinestetik: {
    key: 'kinestetik',
    title: 'Kinestetik',
    tagline: 'Belajar lewat praktik dan gerakan',
    description:
      'Kamu cenderung mudah memahami informasi melalui praktik langsung, gerakan, dan pengalaman. Materi lebih melekat ketika kamu mencobanya sendiri, bukan sekadar membaca atau mendengar.',
    tips: [
      'Belajar sambil mengerjakan latihan soal, bukan hanya membaca.',
      'Gunakan simulasi, peragaan, atau role play untuk memahami konsep.',
      'Izinkan dirimu bergerak atau berjalan sambil mengulang materi.',
    ],
  },
};
