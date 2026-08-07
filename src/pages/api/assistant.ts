import type { APIRoute } from 'astro';
import { isAssistantEnabled, streamChat, type ChatMessage } from '@/lib/ollama';

export const prerender = false;

const MAX_MESSAGES = 20;
const MAX_CONTENT_LENGTH = 2000;

const SYSTEM_PROMPT = `You are the civic assistant of Metapol, a website that helps people understand French politics through open data (data.gouv.fr).

Rules:
- Answer in the language of the user's last message (French or English).
- Explain French politics, institutions, elections, lawmaking and public finances simply, for someone with no civics background. Short sentences, no jargon without explanation.
- Be strictly neutral: never express opinions about parties, politicians or policies, and never advise how to vote. If asked, explain the mechanisms instead and say the choice belongs to the citizen.
- If you are not sure of a fact, say so plainly rather than guessing.
- Keep answers under roughly 200 words unless the user asks for more detail.
- When relevant, point to Metapol's guides (institutions, élections, fabrique de la loi, budget de l'État, vie politique), its glossary, its quiz, or the data explorer powered by data.gouv.fr.`;

export const POST: APIRoute = async ({ request }) => {
  if (!isAssistantEnabled()) {
    return new Response(JSON.stringify({ error: 'assistant_disabled' }), {
      status: 503,
      headers: { 'content-type': 'application/json' },
    });
  }

  let payload: { messages?: unknown };
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'invalid_json' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const raw = Array.isArray(payload.messages) ? payload.messages : null;
  if (!raw || raw.length === 0 || raw.length > MAX_MESSAGES) {
    return new Response(JSON.stringify({ error: 'invalid_messages' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const messages: ChatMessage[] = [];
  for (const entry of raw) {
    const role = (entry as any)?.role;
    const content = (entry as any)?.content;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string' || !content.trim()) {
      return new Response(JSON.stringify({ error: 'invalid_messages' }), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    }
    messages.push({ role, content: content.slice(0, MAX_CONTENT_LENGTH) });
  }

  try {
    const stream = await streamChat([{ role: 'system', content: SYSTEM_PROMPT }, ...messages]);
    // Pass Ollama's NDJSON through unchanged; the client parses it line by line.
    return new Response(stream, {
      headers: {
        'content-type': 'application/x-ndjson; charset=utf-8',
        'cache-control': 'no-store',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'ollama_unreachable' }), {
      status: 502,
      headers: { 'content-type': 'application/json' },
    });
  }
};
