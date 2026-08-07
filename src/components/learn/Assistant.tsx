import { createSignal, For, Show } from 'solid-js';

type Message = { role: 'user' | 'assistant'; content: string };

export type AssistantLabels = {
  placeholder: string;
  send: string;
  thinking: string;
  error: string;
  disclaimer: string;
  starters: string[];
};

export default function Assistant(props: { labels: AssistantLabels }) {
  const [messages, setMessages] = createSignal<Message[]>([]);
  const [input, setInput] = createSignal('');
  const [busy, setBusy] = createSignal(false);
  const [failed, setFailed] = createSignal(false);
  let scroller: HTMLDivElement | undefined;

  const scrollDown = () => {
    queueMicrotask(() => scroller?.scrollTo({ top: scroller.scrollHeight }));
  };

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy()) return;
    setFailed(false);
    setInput('');

    const history = [...messages(), { role: 'user' as const, content }];
    setMessages(history);
    setBusy(true);
    scrollDown();

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-10) }),
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));

      setMessages((m) => [...m, { role: 'assistant', content: '' }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      const append = (delta: string) => {
        if (!delta) return;
        setMessages((m) => {
          const copy = m.slice();
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = { ...last, content: last.content + delta };
          return copy;
        });
        scrollDown();
      };

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const chunk = JSON.parse(line);
            append(chunk?.message?.content ?? '');
          } catch {
            // Ignore malformed chunks; the stream continues.
          }
        }
      }
      if (buffer.trim()) {
        try {
          const chunk = JSON.parse(buffer);
          append(chunk?.message?.content ?? '');
        } catch {
          // Trailing partial chunk — nothing usable.
        }
      }
    } catch {
      setFailed(true);
      // Drop the empty assistant bubble if streaming never started.
      setMessages((m) => (m[m.length - 1]?.role === 'assistant' && !m[m.length - 1].content ? m.slice(0, -1) : m));
    } finally {
      setBusy(false);
      scrollDown();
    }
  }

  return (
    <div class="card bg-base-100 border border-base-300">
      <div class="card-body p-4 sm:p-6">
        <div ref={scroller} class="h-96 overflow-y-auto pr-1">
          <Show when={messages().length === 0}>
            <div class="h-full flex flex-col items-center justify-center gap-3">
              <For each={props.labels.starters}>
                {(starter) => (
                  <button type="button" class="btn btn-sm btn-outline normal-case font-normal" onClick={() => send(starter)}>
                    {starter}
                  </button>
                )}
              </For>
            </div>
          </Show>

          <For each={messages()}>
            {(message) => (
              <div class={`chat ${message.role === 'user' ? 'chat-end' : 'chat-start'}`}>
                <div class={`chat-bubble whitespace-pre-wrap ${message.role === 'user' ? 'chat-bubble-primary' : ''}`}>
                  {message.content || <span class="loading loading-dots loading-sm" aria-label={props.labels.thinking} />}
                </div>
              </div>
            )}
          </For>

          <Show when={failed()}>
            <div role="alert" class="alert alert-error mt-3">
              <span>{props.labels.error}</span>
            </div>
          </Show>
        </div>

        <form
          class="join w-full mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            send(input());
          }}
        >
          <input
            type="text"
            class="input input-bordered join-item w-full"
            placeholder={props.labels.placeholder}
            value={input()}
            onInput={(e) => setInput(e.currentTarget.value)}
            disabled={busy()}
            aria-label={props.labels.placeholder}
          />
          <button type="submit" class="btn btn-primary join-item" disabled={busy() || !input().trim()}>
            <Show when={!busy()} fallback={<span class="loading loading-spinner loading-sm" />}>
              {props.labels.send}
            </Show>
          </button>
        </form>

        <p class="text-xs opacity-60 mt-2">{props.labels.disclaimer}</p>
      </div>
    </div>
  );
}
