import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, X, RotateCcw, BookOpen } from "lucide-react";
import { QUESTIONS } from "@/lib/quiz-data";
import { loadResult, scoreOf, type QuizResult } from "@/lib/quiz-store";

export const Route = createFileRoute("/results")({
  head: () => ({ meta: [{ title: "Quiz Results — Photosynthesis" }] }),
  component: Results,
});

function feedback(s: number) {
  if (s >= 18) return ["Outstanding! 🌟", "You're a true photosynthesis expert."];
  if (s >= 14) return ["Great job! 🌿", "You understand most of the lesson really well."];
  if (s >= 10) return ["Good effort! 🌱", "Review the notes and try again to grow your score."];
  return ["Keep growing! 🌾", "Go back through the lesson and give it another try."];
}

function Results() {
  const [r, setR] = useState<QuizResult | null | undefined>(undefined);
  useEffect(() => setR(loadResult()), []);

  if (r === undefined) return <div className="min-h-[60vh]" />;
  if (!r) return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">No quiz results yet</h1>
      <Link to="/quiz" className="mt-6 inline-flex rounded-2xl bg-primary px-6 py-3 font-semibold text-primary-foreground">Start Quiz</Link>
    </main>
  );

  const key = QUESTIONS.map((q) => q.answer);
  const score = scoreOf(r.answers, key);
  const [title, sub] = feedback(score);
  const C = 2 * Math.PI * 70;
  const mins = Math.floor(r.timeUsed / 60), secs = r.timeUsed % 60;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <section className="animate-fade-up rounded-2xl bg-primary p-8 text-center text-primary-foreground shadow-card sm:p-12">
        {r.timedOut && <p className="mb-4 inline-block rounded-full bg-primary-foreground/15 px-4 py-1 text-sm">⏰ Time's up — your quiz was submitted automatically</p>}
        <div className="relative mx-auto h-48 w-48">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="12" />
            <circle cx="80" cy="80" r="70" fill="none" stroke="var(--sun)" strokeWidth="12" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - score / 20)} style={{ transition: "stroke-dashoffset 1.2s ease" }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span data-testid="score" className="text-5xl font-extrabold">{score}</span>
            <span className="text-sm opacity-80">out of 20</span>
          </div>
        </div>
        <h1 className="mt-6 text-3xl font-extrabold">{title}</h1>
        <p className="mt-2 opacity-85">{sub}</p>
        <p className="mt-2 text-sm opacity-70">Time used: {mins}m {secs}s</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex items-center gap-2 rounded-2xl bg-primary-foreground px-6 py-3 font-semibold text-primary"><BookOpen className="h-5 w-5" /> Back to Lesson</Link>
          <Link to="/quiz" className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-foreground px-6 py-3 font-semibold"><RotateCcw className="h-5 w-5" /> Retake Quiz</Link>
        </div>
      </section>

      <h2 className="mt-12 text-2xl font-bold text-primary">Answer Review</h2>
      <div className="mt-5 space-y-4">
        {QUESTIONS.map((q, i) => {
          const a = r.answers[i];
          const ok = a === q.answer;
          return (
            <div key={i} className={`rounded-2xl border-2 p-5 shadow-card ${ok ? "border-success bg-success-soft" : "border-destructive bg-danger-soft"}`}>
              <div className="flex gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-primary-foreground ${ok ? "bg-success" : "bg-destructive"}`}>
                  {ok ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{i + 1}. {q.q}</p>
                  {ok ? (
                    <p className="mt-2 font-medium text-primary">✓ {q.options[q.answer]}</p>
                  ) : (
                    <div className="mt-2 space-y-1">
                      <p className="text-destructive line-through">{a === null || a === undefined ? "Not answered" : `Your answer: ${q.options[a]}`}</p>
                      <p className="inline-block rounded-lg bg-success px-3 py-1 font-semibold text-primary-foreground">Correct: {q.options[q.answer]}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
