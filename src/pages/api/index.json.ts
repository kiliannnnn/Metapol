import type { APIRoute } from 'astro';
import { getRecentEvents, getStats, getTopics } from '@/lib/db/client';

export const GET: APIRoute = async () => {
  try {
    const events = getRecentEvents(10);
    const topics = getTopics(20);
    const stats = getStats();

    return new Response(JSON.stringify({
      events,
      topics,
      stats,
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch data' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
