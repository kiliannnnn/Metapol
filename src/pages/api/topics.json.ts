import type { APIRoute } from 'astro';
import { getTopics, getTopicBySlug } from '@/lib/db/client';

export const GET: APIRoute = async ({ url }) => {
  const slug = url.searchParams.get('slug');

  try {
    if (slug) {
      const topic = getTopicBySlug(slug);
      if (!topic) {
        return new Response(JSON.stringify({ error: 'Topic not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ topic }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const topics = getTopics(50);
    return new Response(JSON.stringify({ topics }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to fetch topics' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
