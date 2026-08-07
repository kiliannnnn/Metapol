/**
 * Optional integration with a self-hosted Ollama server (https://ollama.com).
 *
 * Enabled by setting OLLAMA_URL in the environment (e.g. a machine on your
 * LAN: http://192.168.1.19:11434). When unset, the assistant feature is
 * disabled and its page explains how to turn it on. OLLAMA_MODEL is optional;
 * when missing, the first model installed on the server is used.
 */

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

const CONNECT_TIMEOUT_MS = 8_000;
const STREAM_TIMEOUT_MS = 120_000;
const MODEL_CACHE_TTL_MS = 5 * 60 * 1000;

export function getOllamaUrl(): string | null {
  const url = import.meta.env.OLLAMA_URL ?? process.env.OLLAMA_URL ?? '';
  return url ? url.replace(/\/$/, '') : null;
}

export function isAssistantEnabled(): boolean {
  return getOllamaUrl() !== null;
}

let modelCache: { expires: number; model: string } | null = null;

/** OLLAMA_MODEL if set, otherwise the first model installed on the server. */
export async function resolveModel(): Promise<string | null> {
  const configured = import.meta.env.OLLAMA_MODEL ?? process.env.OLLAMA_MODEL ?? '';
  if (configured) return configured;

  if (modelCache && modelCache.expires > Date.now()) return modelCache.model;

  const url = getOllamaUrl();
  if (!url) return null;
  const res = await fetch(`${url}/api/tags`, {
    signal: AbortSignal.timeout(CONNECT_TIMEOUT_MS),
  });
  if (!res.ok) return null;
  const body = (await res.json()) as { models?: { name: string }[] };
  const model = body.models?.[0]?.name;
  if (!model) return null;
  modelCache = { expires: Date.now() + MODEL_CACHE_TTL_MS, model };
  return model;
}

/**
 * Start a streaming chat completion. Returns Ollama's NDJSON stream
 * (one JSON object per line, with `message.content` token deltas).
 */
export async function streamChat(messages: ChatMessage[]): Promise<ReadableStream<Uint8Array>> {
  const url = getOllamaUrl();
  if (!url) throw new Error('Ollama is not configured');

  const model = await resolveModel();
  if (!model) throw new Error('No model available on the Ollama server');

  const res = await fetch(`${url}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model, messages, stream: true }),
    signal: AbortSignal.timeout(STREAM_TIMEOUT_MS),
  });
  if (!res.ok || !res.body) {
    throw new Error(`Ollama answered ${res.status}`);
  }
  return res.body;
}
