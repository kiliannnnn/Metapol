import type { APIRoute } from 'astro';
import { getEventsByTopic, getEventById } from '@/lib/db/client';

export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('topic');
  const id = url.searchParams.get('id');
  const limit = parseInt(url.searchParams.get('limit') || '50');

  try {
    if (id) {
      const event = getEventById(id);
      if (!event) {
        return new Response(JSON.stringify({ error: 'Event not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ event }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!slug) {
      return new Response(JSON.stringify({ error: 'Missing topic parameter' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const events = getEventsByTopic(slug, limit);
    return new Response(JSON.stringify({ events }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch events' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
