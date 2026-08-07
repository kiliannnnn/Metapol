import { getDb, closeDb } from '../lib/db/index.js';
import { legifrance } from '../lib/legifrance.js';
import { fileURLToPath } from 'url';

interface EnrichedContent {
  nor: string;
  cid: string;
  titre: string;
  contenu: string;
  nature: string;
  datePublication: string;
  etat: string;
  visa: string[];
}

async function getCidFromContent(contentRaw: string): Promise<string | null> {
  try {
    const data = JSON.parse(contentRaw);
    if (data.cid) return data.cid;
    if (data.id && (data.id.startsWith('LEGITEXT') || data.id.startsWith('JORFTEXT'))) {
      return data.id;
    }
    return null;
  } catch {
    return null;
  }
}

async function getNorFromContent(contentRaw: string): Promise<string | null> {
  try {
    const data = JSON.parse(contentRaw);
    return data.nor || null;
  } catch {
    return null;
  }
}

async function enrichWithConsult(): Promise<void> {
  const db = getDb();

  const rawItems = db.prepare(`
    SELECT id, content_raw, source
    FROM raw_items
    WHERE source = 'datagouv_dump'
    AND content_raw LIKE '%"titre":"LEGITEXT%'
    LIMIT 100
  `).all() as Array<{ id: string; content_raw: string; source: string }>;

  console.log(`Found ${rawItems.length} items to enrich with consult API\n`);

  const updateRaw = db.prepare(`
    UPDATE raw_items SET content_raw = ? WHERE id = ?
  `);

  let enriched = 0;
  let errors = 0;
  let skipped = 0;

  for (let i = 0; i < rawItems.length; i++) {
    const item = rawItems[i];
    const nor = await getNorFromContent(item.content_raw);
    const cid = await getCidFromContent(item.content_raw);

    if (!nor && !cid) {
      skipped++;
      continue;
    }

    process.stdout.write(`[${i + 1}/${rawItems.length}] ${item.id.substring(0, 20)}... `);

    let consultResult = null;

    if (nor) {
      consultResult = await legifrance.getJoWithNor(nor);
      if (!consultResult) {
        if (cid) {
          consultResult = await legifrance.lawDecree(cid);
        }
      }
    } else if (cid) {
      consultResult = await legifrance.legiPart(cid);
      if (!consultResult) {
        consultResult = await legifrance.jorfPart(cid);
      }
    }

    if (consultResult && consultResult.titre && !consultResult.titre.startsWith('LEGITEXT')) {
      try {
        const oldData = JSON.parse(item.content_raw);
        const newData = {
          ...oldData,
          titre: consultResult.titre,
          contenu: consultResult.contenu || oldData.content || '',
          nature: consultResult.nature || oldData.nature,
          datePublication: consultResult.datePublication || oldData.datePublication,
          etat: consultResult.etat || oldData.etat,
          visa: consultResult.visa || [],
        };

        updateRaw.run(JSON.stringify(newData), item.id);
        enriched++;
        console.log(`✓ "${consultResult.titre.substring(0, 40)}..."`);
      } catch (err) {
        errors++;
        console.log(`✗ Error updating`);
      }
    } else {
      skipped++;
      console.log(`○ No data`);
    }

    await new Promise(r => setTimeout(r, 150));
  }

  console.log(`\n=== Résumé ===`);
  console.log(`Enriched: ${enriched}`);
  console.log(`Errors: ${errors}`);
  console.log(`Skipped: ${skipped}`);

  closeDb();
}

async function main() {
  await enrichWithConsult();
}

main().catch(console.error);
