import { legifrance } from '../lib/legifrance.js';
import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

interface FetchResult {
  items: any[];
  count: number;
  totalResultNumber: number;
}

async function fetchLatest(
  dateFrom: string,
  dateTo: string,
  saveIntermediate: boolean = true
): Promise<FetchResult> {
  const result: FetchResult = {
    items: [],
    count: 0,
    totalResultNumber: 0,
  };

  let page = 1;
  const pageSize = 50;
  let hasMore = true;

  while (hasMore) {
    try {
      const res = await legifrance.search({
        dateFrom,
        dateTo,
        page,
        pageSize,
      });

      const items = res.results || [];
      result.items.push(...items);
      result.count += items.length;
      result.totalResultNumber = res.totalResultNumber;

      console.log(`Page ${page}: ${items.length} résultats (total: ${res.totalResultNumber})`);

      if (items.length < pageSize) {
        hasMore = false;
      } else {
        page++;
        await new Promise((r) => setTimeout(r, 200));
      }
    } catch (error) {
      console.error(`Erreur page ${page}:`, error);
      hasMore = false;
    }
  }

  if (saveIntermediate && result.items.length > 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(
      INTERMEDIATE_DIR,
      `fetch-${dateFrom}-${dateTo}-${timestamp}.json`
    );
    fs.writeFileSync(filepath, JSON.stringify(result, null, 2));
    console.log(`Fichier intermédiaire sauvegardé: ${filepath}`);
  }

  return result;
}

async function saveToDb(result: FetchResult): Promise<number> {
  const db = getDb();

  const stmt = db.prepare(`
    INSERT OR IGNORE INTO raw_items
    (id, source, content_raw, date_fetch, status)
    VALUES (?, 'legifrance_api', ?, datetime('now'), 'new')
  `);

  let saved = 0;

  for (const item of result.items) {
    try {
      const id = item.nor || item.id;
      if (!id) {
        console.warn('Item sans ID:', item);
        continue;
      }

      stmt.run(id, JSON.stringify(item));
      saved++;
    } catch (error) {
      console.error('Erreur insert:', error);
    }
  }

  return saved;
}

async function main() {
  const now = new Date();
  const from = new Date(now);
  from.setDate(now.getDate() - 1);

  const dateTo = now.toISOString().split('T')[0];
  const dateFrom = from.toISOString().split('T')[0];

  console.log(`Récupération des publications du ${dateFrom} au ${dateTo}`);

  const result = await fetchLatest(dateFrom, dateTo);
  const saved = await saveToDb(result);

  console.log(`Terminé: ${result.count} résultats trouvés, ${saved} enregistrés`);
  closeDb();
}

main().catch(console.error);
