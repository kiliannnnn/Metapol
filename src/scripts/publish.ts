import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

interface PublishResult {
  events_created: number;
  topics_updated: number;
  items: Array<{
    event_id: string;
    topic_id: string;
    title: string;
    resume_court: string;
    date_event: string;
  }>;
}

async function publish(
  limit: number = 50,
  saveIntermediate: boolean = true
): Promise<PublishResult> {
  const db = getDb();
  const result: PublishResult = {
    events_created: 0,
    topics_updated: 0,
    items: [],
  };

  const items = db.prepare(`
    SELECT
      ai.id as ai_id,
      ai.extracted_item_id,
      ai.topic_id,
      ai.resume_court,
      ai.resume_long,
      ai.impacts,
      ai.actors,
      ai.context,
      e.content_clean,
      e.signals,
      c.confidence_score,
      t.title as topic_title,
      r.id as raw_item_id,
      r.content_raw,
      r.date_fetch
    FROM ai_outputs ai
    JOIN extracted_items e ON ai.extracted_item_id = e.id
    JOIN categorizations c ON e.id = c.extracted_item_id
    LEFT JOIN topics t ON ai.topic_id = t.id
    JOIN raw_items r ON e.raw_item_id = r.id
    WHERE ai.status = 'draft'
    AND c.status IN ('auto', 'draft')
    ORDER BY r.date_fetch DESC
    LIMIT ?
  `).all(limit) as Array<{
    ai_id: number;
    extracted_item_id: number;
    topic_id: string | null;
    resume_court: string;
    resume_long: string;
    impacts: string;
    actors: string;
    context: string;
    content_clean: string;
    signals: string;
    confidence_score: number;
    topic_title: string | null;
    raw_item_id: string;
    content_raw: string;
    date_fetch: string;
  }>;

  console.log(`Found ${items.length} items ready to publish`);

  const insertEvent = db.prepare(`
    INSERT OR IGNORE INTO events (id, topic_id, article_id, raw_item_id, type, date_event, title, description, source_url, importance_score)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const updateAI = db.prepare(`
    UPDATE ai_outputs SET status = 'published', reviewed_at = datetime('now') WHERE id = ?
  `);

  const updateEventId = db.prepare(`
    UPDATE ai_outputs SET event_id = ? WHERE id = ?
  `);

  const updateTopic = db.prepare(`
    UPDATE topics SET status = 'published', updated_at = datetime('now') WHERE id = ?
  `);

  for (const item of items) {
    try {
      if (!item.topic_id) {
        console.log(`Skipping item ${item.ai_id}: no topic assigned`);
        continue;
      }

      const rawData = JSON.parse(item.content_raw || '{}');
      const signals = JSON.parse(item.signals || '{}');
      const title = signals.titre || rawData.titre || rawData.title || item.topic_title || 'Nouvelle mesure';

      const eventId = `evt-${uuidv4().slice(0, 12)}`;
      const dateEvent = item.date_fetch ? item.date_fetch.split(' ')[0] : new Date().toISOString().split('T')[0];
      const sourceUrl = rawData.url || rawData.permalink || `https://www.legifrance.gouv.fr/${item.topic_id}`;

      insertEvent.run(
        eventId,
        item.topic_id,
        null,
        item.raw_item_id,
        'published',
        dateEvent,
        title,
        item.resume_long || item.resume_court,
        sourceUrl,
        item.confidence_score || 0.5
      );

      updateAI.run(item.ai_id);
      updateEventId.run(eventId, item.ai_id);

      if (item.topic_id && !item.topic_id.startsWith('auto-')) {
        updateTopic.run(item.topic_id);
        result.topics_updated++;
      }

      result.events_created++;
      result.items.push({
        event_id: eventId,
        topic_id: item.topic_id,
        title,
        resume_court: item.resume_court,
        date_event: dateEvent,
      });
    } catch (error) {
      console.error(`Error publishing item ${item.ai_id}:`, error);
    }
  }

  if (saveIntermediate && result.items.length > 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(
      INTERMEDIATE_DIR,
      `publish-${timestamp}.json`
    );
    fs.writeFileSync(filepath, JSON.stringify(result, null, 2));
    console.log(`Saved intermediate file: ${filepath}`);
  }

  return result;
}

async function main() {
  const result = await publish();
  console.log(`\nPublish complete: ${result.events_created} events created, ${result.topics_updated} topics updated`);
  closeDb();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(console.error);
}

export { publish };
