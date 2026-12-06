const KEY = "photosynthesis-quiz-result";
export type QuizResult = { answers: (number | null)[]; timeUsed: number; timedOut: boolean };

export function saveResult(r: QuizResult) {
  sessionStorage.setItem(KEY, JSON.stringify(r));
}
export function loadResult(): QuizResult | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as QuizResult) : null;
  } catch {
    return null;
  }
}
export function scoreOf(answers: (number | null)[], key: number[]) {
  return answers.reduce<number>((s, a, i) => (a === key[i] ? s + 1 : s), 0);
}
