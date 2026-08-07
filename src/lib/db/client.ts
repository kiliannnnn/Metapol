import { getDb } from './index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function getStats() {
  const db = getDb();

  const topicsCount = db.prepare(`SELECT COUNT(*) as count FROM topics WHERE status = 'published'`).get() as any;
  const eventsCount = db.prepare(`SELECT COUNT(*) as count FROM events WHERE description IS NOT NULL AND length(description) > 50`).get() as any;
  const recentEventsCount = db.prepare(`SELECT COUNT(*) as count FROM events WHERE date_event >= date('now', '-7 days')`).get() as any;

  return {
    topics: topicsCount.count,
    events: eventsCount.count,
    recent: recentEventsCount.count,
  };
}

export interface TimelineItem {
  date: string;
  titre: string;
  nature: string;
  nor: string;
  is_current: boolean;
}

export function getEventTimeline(nor: string, limit: number = 10): TimelineItem[] {
  const db = getDb();
  const timeline: TimelineItem[] = [];

  const events = db.prepare(`
    SELECT DISTINCT e.date_event, e.title, r.content_raw, e.nor
    FROM events e
    LEFT JOIN raw_items r ON e.raw_item_id = r.id
    WHERE e.nor = ?
    ORDER BY e.date_event DESC
    LIMIT ?
  `).all(nor, limit) as Array<{
    date_event: string;
    title: string;
    content_raw: string;
    nor: string;
  }>;

  for (const event of events) {
    let titre = event.title;
    let nature = '';

    try {
      if (event.content_raw) {
        const data = JSON.parse(event.content_raw);
        if (data.titre) titre = data.titre;
        if (data.nature) nature = data.nature;
      }
    } catch {}

    timeline.push({
      date: event.date_event,
      titre: titre,
      nature: nature,
      nor: event.nor,
      is_current: true,
    });
  }

  return timeline;
}

export function getTimelineFromDump(nor: string): TimelineItem | null {
  try {
    const timelinePath = path.resolve(__dirname, '../../../data/timeline.json');

    if (!fs.existsSync(timelinePath)) return null;

    const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf-8')) as any[];
    const item = timeline.find((t: any) => t.nor === nor);

    if (!item) return null;

    return {
      date: item.date_publication || item.date_texte,
      titre: `Historique: ${item.nature}`,
      nature: item.nature,
      nor: item.nor,
      is_current: false,
    };
  } catch {
    return null;
  }
}

export interface Event {
  id: string;
  topic_id: string | null;
  article_id: string | null;
  raw_item_id: string | null;
  type: string;
  date_event: string;
  title: string;
  description: string;
  source_url: string | null;
  importance_score: number;
  created_at: string;
}

export interface Article {
  id: string;
  nor: string | null;
  titre: string | null;
  titre_court: string | null;
  type_texte: string | null;
  etat: string | null;
  resume_court: string | null;
  resume_long: string | null;
  impacts: string[];
  actors: string[];
  context: string | null;
  content_original: string | null;
  topic_title: string | null;
  topic_slug: string | null;
  date_event: string;
}

function parseSignals(signalsStr: string): any {
  try {
    return JSON.parse(signalsStr || '{}');
  } catch {
    return {};
  }
}

export function getTopics(limit: number = 20): Topic[] {
  const db = getDb();
  return db.prepare(`
    SELECT id, slug, title, description, category, status, auto_generated, created_at
    FROM topics
    WHERE status = 'published'
    ORDER BY title ASC
    LIMIT ?
  `).all(limit) as Topic[];
}

export function getTopicBySlug(slug: string): Topic | null {
  const db = getDb();
  return db.prepare(`
    SELECT id, slug, title, description, category, status, auto_generated, created_at
    FROM topics
    WHERE slug = ? AND status = 'published'
  `).get(slug) as Topic | null;
}

export function getRecentEvents(limit: number = 10): Article[] {
  const db = getDb();
  return db.prepare(`
    SELECT
      e.id,
      r.content_raw LIKE '%"nor"%' AS nor_found,
      substr(r.content_raw, instr(r.content_raw, '"nor":"') + 7, 20) as nor,
      substr(r.content_raw, instr(r.content_raw, '"titre":"') + 10, 200) as titre_raw,
      e.title,
      ao.resume_court,
      ao.resume_long,
      ao.impacts,
      ao.actors,
      ao.context,
      t.title as topic_title,
      t.slug as topic_slug,
      e.date_event,
      e.source_url,
      e.type,
      e.importance_score,
      e.raw_item_id
    FROM events e
    LEFT JOIN ai_outputs ao ON e.id = ao.event_id
    LEFT JOIN topics t ON e.topic_id = t.id
    LEFT JOIN raw_items r ON e.raw_item_id = r.id
    WHERE e.description IS NOT NULL AND length(e.description) > 50
    ORDER BY e.date_event DESC, e.created_at DESC
    LIMIT ?
  `).all(limit).map((row: any) => {
    let nor = row.nor || null;
    if (nor) {
      nor = nor.substring(0, nor.indexOf('"') > 0 ? nor.indexOf('"') : 20);
    }

    let titre = row.titre_raw || row.title || null;
    if (titre) {
      titre = titre.substring(0, titre.indexOf('"}') > 0 ? titre.indexOf('"}') : titre.length);
    }

    let titre_court: string | null = null;
    let content_original: string | null = null;
    if (row.raw_item_id) {
      const extracted = db.prepare(`SELECT signals, content_original FROM extracted_items WHERE raw_item_id = ?`).get(row.raw_item_id) as any;
      if (extracted) {
        const signals = parseSignals(extracted.signals || '{}');
        titre_court = signals.titre_court || null;
        content_original = extracted.content_original || null;
      }
    }

    return {
      id: row.id,
      nor: nor,
      titre: titre,
      titre_court: titre_court,
      type_texte: row.type,
      etat: null,
      resume_court: row.resume_court,
      resume_long: row.resume_long,
      impacts: typeof row.impacts === 'string' ? JSON.parse(row.impacts || '[]') : [],
      actors: typeof row.actors === 'string' ? JSON.parse(row.actors || '[]') : [],
      context: row.context,
      content_original: content_original,
      topic_title: row.topic_title,
      topic_slug: row.topic_slug,
      date_event: row.date_event,
    };
  }) as Article[];
}

export function getEventsByTopic(topicSlug: string, limit: number = 50): Article[] {
  const db = getDb();
  return db.prepare(`
    SELECT
      e.id,
      r.content_raw LIKE '%"nor"%' AS nor_found,
      substr(r.content_raw, instr(r.content_raw, '"nor":"') + 7, 20) as nor,
      substr(r.content_raw, instr(r.content_raw, '"titre":"') + 10, 200) as titre_raw,
      e.title,
      ao.resume_court,
      ao.resume_long,
      ao.impacts,
      ao.actors,
      ao.context,
      t.title as topic_title,
      t.slug as topic_slug,
      e.date_event,
      e.source_url,
      e.type,
      e.importance_score,
      e.raw_item_id
    FROM events e
    LEFT JOIN ai_outputs ao ON e.id = ao.event_id
    LEFT JOIN topics t ON e.topic_id = t.id
    LEFT JOIN raw_items r ON e.raw_item_id = r.id
    WHERE t.slug = ?
    AND e.description IS NOT NULL AND length(e.description) > 50
    ORDER BY e.date_event DESC, e.importance_score DESC
    LIMIT ?
  `).all(topicSlug, limit).map((row: any) => {
    let nor = row.nor || null;
    if (nor) {
      nor = nor.substring(0, nor.indexOf('"') > 0 ? nor.indexOf('"') : 20);
    }

    let titre = row.titre_raw || row.title || null;
    if (titre) {
      titre = titre.substring(0, titre.indexOf('"}') > 0 ? titre.indexOf('"}') : titre.length);
    }

    let titre_court: string | null = null;
    let content_original: string | null = null;
    if (row.raw_item_id) {
      const extracted = db.prepare(`SELECT signals, content_original FROM extracted_items WHERE raw_item_id = ?`).get(row.raw_item_id) as any;
      if (extracted) {
        const signals = parseSignals(extracted.signals || '{}');
        titre_court = signals.titre_court || null;
        content_original = extracted.content_original || null;
      }
    }

    return {
      id: row.id,
      nor: nor,
      titre: titre,
      titre_court: titre_court,
      type_texte: row.type,
      etat: null,
      resume_court: row.resume_court,
      resume_long: row.resume_long,
      impacts: typeof row.impacts === 'string' ? JSON.parse(row.impacts || '[]') : [],
      actors: typeof row.actors === 'string' ? JSON.parse(row.actors || '[]') : [],
      context: row.context,
      content_original: content_original,
      topic_title: row.topic_title,
      topic_slug: row.topic_slug,
      date_event: row.date_event,
    };
  }) as Article[];
}

export function getEventById(eventId: string): Article | null {
  const db = getDb();
  const row = db.prepare(`
    SELECT
      e.id,
      substr(r.content_raw, instr(r.content_raw, '"nor":"') + 7, 20) as nor,
      substr(r.content_raw, instr(r.content_raw, '"titre":"') + 10, 200) as titre_raw,
      e.title,
      ao.resume_court,
      ao.resume_long,
      ao.impacts,
      ao.actors,
      ao.context,
      t.title as topic_title,
      t.slug as topic_slug,
      e.date_event,
      e.source_url,
      e.type,
      e.description,
      e.importance_score,
      e.raw_item_id
    FROM events e
    LEFT JOIN ai_outputs ao ON e.id = ao.event_id
    LEFT JOIN topics t ON e.topic_id = t.id
    LEFT JOIN raw_items r ON e.raw_item_id = r.id
    WHERE e.id = ?
  `).get(eventId) as any;

  if (!row) return null;

  let nor = row.nor || null;
  if (nor) {
    nor = nor.substring(0, nor.indexOf('"') > 0 ? nor.indexOf('"') : 20);
  }

  let titre = row.titre_raw || row.title || null;
  if (titre) {
    titre = titre.substring(0, titre.indexOf('"}') > 0 ? titre.indexOf('"}') : titre.length);
  }

  let titre_court: string | null = null;
  let content_original: string | null = null;
  if (row.raw_item_id) {
    const extracted = db.prepare(`SELECT signals, content_original FROM extracted_items WHERE raw_item_id = ?`).get(row.raw_item_id) as any;
    if (extracted) {
      const signals = parseSignals(extracted.signals || '{}');
      titre_court = signals.titre_court || null;
      content_original = extracted.content_original || null;
    }
  }

  return {
    id: row.id,
    nor: nor,
    titre: titre,
    titre_court: titre_court,
    type_texte: row.type,
    etat: null,
    resume_court: row.resume_court,
    resume_long: row.resume_long || row.description,
    impacts: typeof row.impacts === 'string' ? JSON.parse(row.impacts || '[]') : [],
    actors: typeof row.actors === 'string' ? JSON.parse(row.actors || '[]') : [],
    context: row.context,
    content_original: content_original,
    topic_title: row.topic_title,
    topic_slug: row.topic_slug,
    date_event: row.date_event,
  };
}

export function searchEvents(query: string, limit: number = 20): Article[] {
  const db = getDb();
  const searchTerm = `%${query}%`;

  return db.prepare(`
    SELECT
      e.id,
      substr(r.content_raw, instr(r.content_raw, '"nor":"') + 7, 20) as nor,
      substr(r.content_raw, instr(r.content_raw, '"titre":"') + 10, 200) as titre_raw,
      e.title,
      ao.resume_court,
      ao.resume_long,
      ao.impacts,
      ao.actors,
      ao.context,
      t.title as topic_title,
      t.slug as topic_slug,
      e.date_event,
      e.source_url,
      e.type,
      e.importance_score,
      e.raw_item_id
    FROM events e
    LEFT JOIN ai_outputs ao ON e.id = ao.event_id
    LEFT JOIN topics t ON e.topic_id = t.id
    LEFT JOIN raw_items r ON e.raw_item_id = r.id
    WHERE (e.title LIKE ? OR ao.resume_court LIKE ? OR ao.resume_long LIKE ? OR t.title LIKE ?)
    AND e.description IS NOT NULL AND length(e.description) > 50
    ORDER BY e.date_event DESC, e.importance_score DESC
    LIMIT ?
  `).all(searchTerm, searchTerm, searchTerm, searchTerm, limit).map((row: any) => {
    let nor = row.nor || null;
    if (nor) {
      nor = nor.substring(0, nor.indexOf('"') > 0 ? nor.indexOf('"') : 20);
    }

    let titre = row.titre_raw || row.title || null;
    if (titre) {
      titre = titre.substring(0, titre.indexOf('"}') > 0 ? titre.indexOf('"}') : titre.length);
    }

    let titre_court: string | null = null;
    let content_original: string | null = null;
    if (row.raw_item_id) {
      const extracted = db.prepare(`SELECT signals, content_original FROM extracted_items WHERE raw_item_id = ?`).get(row.raw_item_id) as any;
      if (extracted) {
        const signals = parseSignals(extracted.signals || '{}');
        titre_court = signals.titre_court || null;
        content_original = extracted.content_original || null;
      }
    }

    return {
      id: row.id,
      nor: nor,
      titre: titre,
      titre_court: titre_court,
      type_texte: row.type,
      etat: null,
      resume_court: row.resume_court,
      resume_long: row.resume_long,
      impacts: typeof row.impacts === 'string' ? JSON.parse(row.impacts || '[]') : [],
      actors: typeof row.actors === 'string' ? JSON.parse(row.actors || '[]') : [],
      context: row.context,
      content_original: content_original,
      topic_title: row.topic_title,
      topic_slug: row.topic_slug,
      date_event: row.date_event,
    };
  }) as Article[];
}

