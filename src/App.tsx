
import { useState } from 'react';
import { Header, Footer } from '@/components/Chrome';
import LandingPage from '@/components/LandingPage';
import QuizPage from '@/components/QuizPage';
import UserFormPage from '@/components/UserFormPage';
import ResultPage from '@/components/ResultPage';
import { QUESTIONS, STYLE_INFO, type StyleKey } from '@/quizData';

type Screen = 'landing' | 'quiz' | 'form' | 'result';

type Scores = Record<StyleKey, number>;

const EMPTY_SCORES: Scores = {
  visual: 0,
  auditori: 0,
  kinestetik: 0,
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [step, setStep] = useState(0);

  const [answers, setAnswers] = useState<(StyleKey | null)[]>(
    Array(QUESTIONS.length).fill(null),
  );

  const [userName, setUserName] = useState('');

  const allAnswered = answers.every(Boolean);

  // Reset kuis
  const resetQuiz = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setStep(0);
  };

  // Kembali ke Landing Page
  const handleHome = () => {
    setScreen('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Memilih jawaban
  const handleSelect = (questionIndex: number, choice: StyleKey) => {
    setAnswers((prev) =>
      prev.map((answer, index) =>
        index === questionIndex ? choice : answer,
      ),
    );
  };

  // Melanjutkan pertanyaan
  const handleNext = () => {
    if (!answers[step]) return;

    if (step < QUESTIONS.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setScreen('form');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Kembali ke pertanyaan sebelumnya
  const handleBack = () => {
    if (step > 0) {
      setStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Mengirim formulir
  const handleSubmitForm = (name: string, _email: string) => {
    setUserName(name);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Menghitung skor
  const scores = answers.reduce<Scores>(
    (acc, answer) => {
      if (answer) {
        acc[answer] += 1;
      }
      return acc;
    },
    { ...EMPTY_SCORES },
  );

  const maxScore = Math.max(
    scores.visual,
    scores.auditori,
    scores.kinestetik,
  );

  // Menentukan gaya belajar dominan
  const dominant = (Object.keys(STYLE_INFO) as StyleKey[]).filter(
    (key) => scores[key] === maxScore,
  );

  const showChrome = screen !== 'landing';

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 font-sans text-slate-900">

      {/* Header utama */}
      {showChrome && <Header onHome={handleHome} />}

      <main className="flex-1">

        {/* Landing Page */}
        {screen === 'landing' && (
          <LandingPage
            onStart={() => {
              resetQuiz();
              setScreen('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Quiz Page */}
        {screen === 'quiz' && (
          <QuizPage
            step={step}
            answers={answers}
            onSelect={handleSelect}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {/* User Form Page */}
        {screen === 'form' && (
          <UserFormPage
            onSubmit={handleSubmitForm}
            onBack={() => {
              setStep(QUESTIONS.length - 1);
              setScreen('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* Result Page */}
        {screen === 'result' && (
          <ResultPage
            name={userName}
            scores={scores}
            dominant={allAnswered ? dominant : []}
            onRestart={() => {
              resetQuiz();
              setScreen('quiz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onHome={handleHome}
          />
        )}

      </main>

      {/* Footer */}
      {showChrome && <Footer />}

    </div>
  );
}
