import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { parseStringPromise } from 'xml2js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DUMPS_DIR = path.resolve(process.cwd(), 'data/datagouv_dumps');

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
  source_file: string;
}

function extractTextContent(structNode: any): string {
  let content = '';

  if (!structNode) return content;

  const processNode = (node: any) => {
    if (typeof node === 'string') {
      content += node + ' ';
      return;
    }

    if (node.LIEN_SECTION_TA) {
      const sections = Array.isArray(node.LIEN_SECTION_TA) ? node.LIEN_SECTION_TA : [node.LIEN_SECTION_TA];
      for (const section of sections) {
        const text = section._ || section;
        if (text) content += text + ' ';
      }
    }

    if (node.LIEN_ART) {
      const articles = Array.isArray(node.LIEN_ART) ? node.LIEN_ART : [node.LIEN_ART];
      for (const article of articles) {
        const num = article.$.num || '';
        content += `Article ${num}. `;
      }
    }

    if (node.STRUCT) {
      processNode(node.STRUCT);
    }
  };

  processNode(structNode);
  return content.trim();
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
    if (!textelr || !textelr.META) return null;

    const meta = textelr.META;
    const metaCommun = meta.META_COMMUN || {};
    const metaSpec = meta.META_SPEC || {};
    const chronicle = metaSpec.META_TEXTE_CHRONICLE || {};

    const id = metaCommun.ID || '';
    const cid = chronicle.CID || '';
    const nor = chronicle.NOR || '';
    const nature = metaCommun.NATURE || '';

    const urlParts = (metaCommun.URL || '').split('/');
    const titre = urlParts[urlParts.length - 1]?.replace('.xml', '') || '';

    const datePublication = chronicle.DATE_PUBLI || '';
    const dateTexte = chronicle.DATE_TEXTE || '';

    let etat = 'VIGUEUR';
    if (textelr.VERSIONS && textelr.VERSIONS.VERSION) {
      const versions = Array.isArray(textelr.VERSIONS.VERSION)
        ? textelr.VERSIONS.VERSION
        : [textelr.VERSIONS.VERSION];
      const activeVersion = versions.find((v: any) => !v.$.etat || v.$.etat === 'VIGUEUR');
      if (activeVersion && activeVersion.$) {
        etat = activeVersion.$.etat || 'VIGUEUR';
      }
    }

    let fullContent = '';
    if (textelr.STRUCT) {
      fullContent = extractTextContent(textelr.STRUCT);
    }

    if (!id) return null;

    return {
      id,
      cid,
      nor,
      nature,
      titre,
      date_publication: datePublication,
      date_texte: dateTexte,
      etat,
      content: fullContent,
      source_file: filepath,
    };
  } catch (error) {
    return null;
  }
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

async function parseDump(dumpPath: string, batchSize: number = 500): Promise<{ processed: number; saved: number; errors: number }> {
  const result = { processed: 0, saved: 0, errors: 0 };

  console.log(`Scanning: ${dumpPath}`);

  const files = await scanDirectory(dumpPath);
  console.log(`Found ${files.length} XML files\n`);

  const db = getDb();

  const checkExists = db.prepare(`SELECT id FROM raw_items WHERE id = ?`);
  const insertRaw = db.prepare(`
    INSERT OR IGNORE INTO raw_items (id, source, content_raw, date_fetch, status)
    VALUES (?, 'datagouv_dump', ?, datetime('now'), 'new')
  `);

  let batch: DumpItem[] = [];
  let lastProgress = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const item = await parseXmlFile(file);

    if (item) {
      batch.push(item);
    } else {
      result.errors++;
    }

    const progress = Math.round((i + 1) / files.length * 100);
    if (progress >= lastProgress + 10) {
      lastProgress = progress;
      console.log(`Progress: ${progress}% (${i + 1}/${files.length})`);
    }

    if (batch.length >= batchSize) {
      for (const item of batch) {
        try {
          const exists = checkExists.get(item.id);
          if (!exists) {
            insertRaw.run(item.id, JSON.stringify(item));
            result.saved++;
          }
          result.processed++;
        } catch {
          result.errors++;
        }
      }
      batch = [];
    }
  }

  if (batch.length > 0) {
    for (const item of batch) {
      try {
        const exists = checkExists.get(item.id);
        if (!exists) {
          insertRaw.run(item.id, JSON.stringify(item));
          result.saved++;
        }
        result.processed++;
      } catch {
        result.errors++;
      }
    }
  }

  return result;
}

async function main() {
  const args = process.argv.slice(2);
  let dumpPath = path.join(DUMPS_DIR, '20260112-212754');

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--path' && args[i + 1]) {
      dumpPath = args[i + 1];
    }
  }

  console.log('=== Parser XML Dumps Datagouv ===\n');

  if (!fs.existsSync(dumpPath)) {
    console.log(`Dump directory not found: ${dumpPath}`);
    console.log('Usage: npx tsx src/scripts/parse-dump.ts --path /path/to/dump');
    process.exit(1);
  }

  const dumpName = path.basename(dumpPath);
  console.log(`Parsing dump: ${dumpName}\n`);

  const result = await parseDump(dumpPath);

  console.log('\n=== Résumé ===');
  console.log(`Fichiers traités: ${result.processed}`);
  console.log(`Nouveaux items: ${result.saved}`);
  console.log(`Erreurs: ${result.errors}`);

  closeDb();
}

main().catch(console.error);
