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

    const chronicle = result.TEXTELR?.META?.META_SPEC?.META_TEXTE_CHRONICLE || {};
    const metaCommun = result.TEXTELR?.META?.META_COMMUN || {};

    return {
      id: metaCommun.ID || '',
      cid: chronicle.CID || '',
      nor: chronicle.NOR || '',
      nature: metaCommun.NATURE || '',
      date_publication: chronicle.DATE_PUBLI || '',
      date_texte: chronicle.DATE_TEXTE || '',
      etat: getEtat(result.TEXTELR?.VERSIONS?.VERSION),
      content: extractContent(result.TEXTELR?.STRUCT),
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
    if (typeof node === 'string') content += node + ' ';
    if (node.LIEN_SECTION_TA) {
      const sections = Array.isArray(node.LIEN_SECTION_TA) ? node.LIEN_SECTION_TA : [node.LIEN_SECTION_TA];
      for (const s of sections) content += (s._ || s) + ' ';
    }
    if (node.STRUCT) process(node.STRUCT);
  };
  process(structNode);
  return content.trim();
}

async function buildTimeline(dumpPath: string, outputPath: string) {
  console.log(`Scanning: ${dumpPath}`);
  const files = await scanDirectory(dumpPath);
  console.log(`Found ${files.length} files\n`);

  const db = getDb();
  
  const existingNor = new Set();
  const existingRaw = db.prepare(`SELECT id, content_raw FROM raw_items WHERE source = 'legifrance_api'`).all() as any[];
  for (const row of existingRaw) {
    try {
      const data = JSON.parse(row.content_raw);
      if (data.nor) existingNor.add(data.nor);
    } catch {}
  }

  const processedNor = new Set();
  const timelineEvents: any[] = [];
  let processed = 0;
  let newTexts = 0;

  for (const file of files) {
    const item = await parseXmlFile(file);
    if (!item?.nor) continue;
    if (processedNor.has(item.nor)) continue;
    processedNor.add(item.nor);

    const isNew = !existingNor.has(item.nor);
    if (isNew) newTexts++;

    timelineEvents.push({
      nor: item.nor,
      nature: item.nature,
      date_publication: item.date_publication,
      date_texte: item.date_texte,
      etat: item.etat,
      content_preview: item.content.substring(0, 200),
      is_new: isNew,
    });

    processed++;
    if (processed % 1000 === 0) {
      console.log(`Processed ${processed}/${files.length}...`);
    }
  }

  fs.writeFileSync(outputPath, JSON.stringify(timelineEvents, null, 2));
  console.log(`\nTimeline saved to: ${outputPath}`);
  console.log(`Total unique events: ${timelineEvents.length}`);
  console.log(`New texts (not in API): ${newTexts}`);

  closeDb();
}

async function main() {
  const args = process.argv.slice(2);
  let dumpPath = path.resolve(process.cwd(), 'data/datagouv_dumps/20260112-212754');
  let outputPath = path.resolve(process.cwd(), 'data/timeline.json');

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--path' && args[i + 1]) dumpPath = args[i + 1];
    if (args[i] === '--output' && args[i + 1]) outputPath = args[i + 1];
  }

  console.log('=== Build Timeline from Dump ===\n');

  if (!fs.existsSync(dumpPath)) {
    console.log('Dump directory not found');
    process.exit(1);
  }

  await buildTimeline(dumpPath, outputPath);
}

main().catch(console.error);
