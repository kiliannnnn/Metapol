import { createSignal, For, Show } from 'solid-js';

export type QuizItem = {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  guideHref?: string;
  guideLabel?: string;
};

export type QuizLabels = {
  question: string;      // "Question"
  next: string;          // "Next question"
  seeResults: string;    // "See my results"
  resultsTitle: string;  // "Your score"
  retry: string;         // "Try again"
  correct: string;       // "Correct!"
  incorrect: string;     // "Not quite."
  readGuide: string;     // "Read the related guide"
  scoreGreat: string;
  scoreGood: string;
  scoreLearn: string;
};

export default function Quiz(props: { items: QuizItem[]; labels: QuizLabels }) {
  const [index, setIndex] = createSignal(0);
  const [selected, setSelected] = createSignal<number | null>(null);
  const [score, setScore] = createSignal(0);
  const [finished, setFinished] = createSignal(false);

  const item = () => props.items[index()];
  const answered = () => selected() !== null;
  const isLast = () => index() === props.items.length - 1;

  function pick(i: number) {
    if (answered()) return;
    setSelected(i);
    if (i === item().correct) setScore((s) => s + 1);
  }

  function next() {
    if (isLast()) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  }

  function retry() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  const scoreMessage = () => {
    const ratio = score() / props.items.length;
    if (ratio >= 0.8) return props.labels.scoreGreat;
    if (ratio >= 0.5) return props.labels.scoreGood;
    return props.labels.scoreLearn;
  };

  const optionClass = (i: number) => {
    if (!answered()) return 'btn btn-outline justify-start text-left h-auto min-h-12 py-3 normal-case font-normal w-full';
    const base = 'btn justify-start text-left h-auto min-h-12 py-3 normal-case font-normal w-full pointer-events-none';
    if (i === item().correct) return `${base} btn-success`;
    if (i === selected()) return `${base} btn-error`;
    return `${base} btn-ghost border border-base-300 opacity-60`;
  };

  return (
    <div class="card bg-base-100 border border-base-300">
      <div class="card-body p-6">
        <Show
          when={!finished()}
          fallback={
            <div class="text-center py-6">
              <p class="text-lg opacity-80 mb-2">{props.labels.resultsTitle}</p>
              <p class="text-5xl font-extrabold mb-4">
                {score()} / {props.items.length}
              </p>
              <p class="mb-6 opacity-90">{scoreMessage()}</p>
              <button type="button" class="btn btn-primary" onClick={retry}>
                {props.labels.retry}
              </button>
            </div>
          }
        >
          <div class="flex items-center justify-between mb-4">
            <span class="text-sm opacity-70">
              {props.labels.question} {index() + 1} / {props.items.length}
            </span>
            <progress
              class="progress progress-primary w-32"
              value={index() + (answered() ? 1 : 0)}
              max={props.items.length}
            />
          </div>

          <h2 class="text-xl font-semibold mb-5">{item().question}</h2>

          <div class="grid gap-2">
            <For each={item().options}>
              {(option, i) => (
                <button type="button" class={optionClass(i())} onClick={() => pick(i())}>
                  {option}
                </button>
              )}
            </For>
          </div>

          <Show when={answered()}>
            <div class={`mt-5 rounded-box border p-4 ${selected() === item().correct ? 'border-success bg-success/10' : 'border-error bg-error/10'}`}>
              <p class="font-semibold mb-1">
                {selected() === item().correct ? props.labels.correct : props.labels.incorrect}
              </p>
              <p class="text-sm leading-relaxed">{item().explanation}</p>
              <Show when={item().guideHref}>
                <a class="link link-primary text-sm mt-2 inline-block" href={item().guideHref}>
                  {props.labels.readGuide}{item().guideLabel ? ` — ${item().guideLabel}` : ''} →
                </a>
              </Show>
            </div>
            <div class="mt-4 flex justify-end">
              <button type="button" class="btn btn-primary" onClick={next}>
                {isLast() ? props.labels.seeResults : props.labels.next}
              </button>
            </div>
          </Show>
        </Show>
      </div>
    </div>
  );
}
