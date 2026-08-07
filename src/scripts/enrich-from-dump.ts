import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { parseStringPromise } from 'xml2js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

interface DumpItem {
  id: string;
  cid: string;
  nor: string;
  nature: string;
  titre: string;
  date_publication: string;
  date_texte: string;
  etat: string;
  content: string;
}

async function scanDirectory(dir: string): Promise<string[]> {
  const files: string[] = [];
  if (!fs.existsSync(dir)) return files;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await scanDirectory(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.xml')) {
      files.push(fullPath);
    }
  }
  return files;
}

async function parseXmlFile(filepath: string): Promise<DumpItem | null> {
  try {
    const content = fs.readFileSync(filepath, 'utf-8');
    const result = await parseStringPromise(content, {
      explicitArray: false,
      ignoreAttrs: false,
      trim: true,
    });

    const textelr = result.TEXTELR;
    if (!textelr?.META) return null;

    const chronicle = textelr.META.META_SPEC?.META_TEXTE_CHRONICLE || {};
    const metaCommun = textelr.META.META_COMMUN || {};

    return {
      id: metaCommun.ID || '',
      cid: chronicle.CID || '',
      nor: chronicle.NOR || '',
      nature: metaCommun.NATURE || '',
      titre: '',
      date_publication: chronicle.DATE_PUBLI || '',
      date_texte: chronicle.DATE_TEXTE || '',
      etat: getEtat(textelr.VERSIONS?.VERSION),
      content: extractContent(textelr.STRUCT),
    };
  } catch {
    return null;
  }
}

function getEtat(versions: any): string {
  if (!versions) return 'VIGUEUR';
  const list = Array.isArray(versions) ? versions : [versions];
  const active = list.find((v: any) => !v.$.etat || v.$.etat === 'VIGUEUR');
  return active?.$.etat || 'VIGUEUR';
}

function extractContent(structNode: any): string {
  if (!structNode) return '';
  let content = '';
  const process = (node: any) => {
    if (typeof node === 'string') {
      content += node + ' ';
    } else if (node.LIEN_SECTION_TA) {
      const sections = Array.isArray(node.LIEN_SECTION_TA) ? node.LIEN_SECTION_TA : [node.LIEN_SECTION_TA];
      for (const s of sections) content += (s._ || s) + ' ';
    }
    if (node.STRUCT) process(node.STRUCT);
  };
  process(structNode);
  return content.trim();
}

async function enrichFromDump(dumpPath: string): Promise<{ matched: number; enriched: number; new: number }> {
  const db = getDb();
  const result = { matched: 0, enriched: 0, new: 0 };

  console.log(`Scanning: ${dumpPath}`);
  const files = await scanDirectory(dumpPath);
  console.log(`Found ${files.length} files\n`);

  const checkRaw = db.prepare(`SELECT id, content_raw FROM raw_items WHERE nor = ? AND source = 'datagouv_dump' LIMIT 1`);
  const checkEvent = db.prepare(`SELECT e.id FROM events e JOIN raw_items r ON e.raw_item_id = r.id WHERE r.nor = ?`);
  const updateAiOutput = db.prepare(`
    UPDATE ai_outputs 
    SET context = ?, impacts = ?, status = 'published'
    WHERE event_id = ?
  `);

  let processed = 0;
  for (const file of files) {
    const item = await parseXmlFile(file);
    if (!item?.nor) continue;

    const existingRaw = checkRaw.get(item.nor) as any;
    const existingEvent = checkEvent.get(item.nor) as any;

    if (existingEvent) {
      const rawData = existingRaw?.content_raw ? JSON.parse(existingRaw.content_raw) : {};
      
      const existingContext = db.prepare(`SELECT impacts, context FROM ai_outputs WHERE event_id = ?`).get(existingEvent.id) as any;
      
      const historicalContext = buildHistoricalContext(item, rawData);
      
      if (existingContext) {
        const impacts = JSON.parse(existingContext.impacts || '[]');
        if (!impacts.some((i: string) => i.toLowerCase().includes('historique'))) {
          impacts.push(`Historique: ${item.etat} depuis ${item.date_publication}`);
          updateAiOutput.run(
            historicalContext,
            JSON.stringify(impacts),
            existingEvent.id
          );
          result.enriched++;
        }
      }
      result.matched++;
    } else if (item.etat === 'VIGUEUR') {
      result.new++;
    }

    processed++;
    if (processed % 500 === 0) {
      console.log(`Processed ${processed}/${files.length}...`);
    }
  }

  return result;
}

function buildHistoricalContext(item: DumpItem, rawData: any): string {
  let context = `Ce texte a été publié le ${item.date_publication}`;
  if (item.etat !== 'VIGUEUR') {
    context += ` et est actuellement ${item.etat.toLowerCase()}`;
  }
  context += `. Référence NOR: ${item.nor}`;
  return context;
}

async function main() {
  const args = process.argv.slice(2);
  let dumpPath = path.resolve(process.cwd(), 'data/datagouv_dumps/20260112-212754');

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--path' && args[i + 1]) dumpPath = args[i + 1];
  }

  console.log('=== Enrichissement depuis dump ===\n');

  if (!fs.existsSync(dumpPath)) {
    console.log('Dump directory not found');
    process.exit(1);
  }

  const result = await enrichFromDump(dumpPath);

  console.log('\n=== Résumé ===');
  console.log(`Texts matched with existing: ${result.matched}`);
  console.log(`Articles enriched: ${result.enriched}`);
  console.log(`New VIGUEUR texts: ${result.new}`);

  closeDb();
}

main().catch(console.error);
