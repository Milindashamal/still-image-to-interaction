import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Send } from "lucide-react";
import { QUESTIONS } from "@/lib/quiz-data";
import { saveResult } from "@/lib/quiz-store";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "Photosynthesis Quiz — Grade 7 Science" }] }),
  component: Quiz,
});

const TOTAL = 30 * 60;

function Quiz() {
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null));
  const [left, setLeft] = useState(TOTAL);
  const done = useRef(false);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const submit = useCallback((timedOut: boolean, remaining: number) => {
    if (done.current) return;
    done.current = true;
    saveResult({ answers: answersRef.current, timeUsed: TOTAL - remaining, timedOut });
    navigate({ to: "/results" });
  }, [navigate]);

  useEffect(() => {
    const id = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (left === 0) submit(true, 0); }, [left, submit]);

  const q = QUESTIONS[idx]!;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const low = left < 5 * 60;
  const answered = answers.filter((a) => a !== null).length;
  const last = idx === QUESTIONS.length - 1;

  return (
    <main>
      <div className="sticky top-0 z-20 border-b border-border bg-card/70 backdrop-blur-lg">
        <div className="mx-auto max-w-3xl px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-muted-foreground">Photosynthesis Quiz</p>
              <p className="font-bold text-primary">Question {idx + 1} of {QUESTIONS.length}</p>
            </div>
            <div data-testid="timer" className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 font-mono text-lg font-bold ${low ? "animate-pulse-red bg-destructive text-destructive-foreground" : "bg-accent text-primary"}`}>
              <Clock className="h-5 w-5" /> {mm}:{ss}
            </div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-secondary transition-all duration-500" style={{ width: `${((idx + 1) / QUESTIONS.length) * 100}%` }} />
          </div>
          <p className="mt-1 text-right text-xs text-muted-foreground">{answered} answered</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8">
        <div key={idx} className="animate-fade-up rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10">
          <h1 className="text-xl font-bold leading-snug sm:text-2xl">{q.q}</h1>
          <div role="radiogroup" className="mt-6 grid gap-3">
            {q.options.map((opt, i) => {
              const sel = answers[idx] === i;
              return (
                <button key={opt} role="radio" aria-checked={sel}
                  onClick={() => setAnswers((a) => a.map((v, j) => (j === idx ? i : v)))}
                  className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left text-base transition-all sm:p-5 ${sel ? "border-secondary bg-accent font-semibold text-accent-foreground shadow-card" : "border-border hover:border-secondary/50 hover:bg-muted"}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 font-bold ${sel ? "border-secondary bg-secondary text-secondary-foreground" : "border-border text-muted-foreground"}`}>{"ABCD"[i]}</span>
                  <span className="min-w-0">{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <button disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}
            className="flex items-center justify-center gap-2 rounded-2xl border-2 border-primary bg-card py-4 text-lg font-semibold text-primary transition-colors hover:bg-accent disabled:opacity-40">
            <ChevronLeft className="h-5 w-5" /> Previous
          </button>
          {last ? (
            <button onClick={() => submit(false, left)} className="flex items-center justify-center gap-2 rounded-2xl bg-secondary py-4 text-lg font-bold text-secondary-foreground shadow-card transition-transform hover:scale-[1.02]">
              Submit Quiz <Send className="h-5 w-5" />
            </button>
          ) : (
            <button onClick={() => setIdx((i) => i + 1)} className="flex items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-lg font-semibold text-primary-foreground shadow-card transition-colors hover:bg-secondary">
              Next <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {QUESTIONS.map((_, i) => (
            <button key={i} aria-label={`Go to question ${i + 1}`} onClick={() => setIdx(i)}
              className={`h-9 w-9 rounded-lg text-sm font-semibold transition-colors ${i === idx ? "bg-primary text-primary-foreground" : answers[i] !== null ? "bg-accent text-primary" : "bg-card text-muted-foreground border border-border"}`}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
