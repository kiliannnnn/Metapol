import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

interface ExtractedItem {
  id: number;
  raw_item_id: string;
  content_clean: string;
  content_original: string;
  signals: {
    titre?: string;
    titre_court?: string;
    nor?: string;
    date_effet?: string;
    acteurs?: string[];
    montant?: string;
    type_texte?: string;
    nature?: string;
    etat?: string;
  };
  date_extracted: string;
}

function extractSignals(rawData: any): ExtractedItem['signals'] {
  const signals: ExtractedItem['signals'] = {};

  let titre = '';
  if (rawData.titles && rawData.titles.length > 0) {
    titre = rawData.titles[0].title || '';
  } else if (rawData.titre) {
    titre = rawData.titre;
  }
  signals.titre = titre;

  if (rawData.nor) {
    signals.nor = rawData.nor;
  }

  if (rawData.nature) {
    signals.type_texte = rawData.nature.toLowerCase();
  }

  if (rawData.etat) {
    signals.etat = rawData.etat;
  }

  const dateEffetMatch = rawData.text?.match(
    /(?:entre en vigueur|applicable|s'applique|effective)\s+(?:le|à partir du)\s+(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i
  );
  if (dateEffetMatch) {
    signals.date_effet = dateEffetMatch[1];
  }

  const acteurs: string[] = [];
  const ministeres = [
    "Ministre de l'Intérieur",
    "Ministre de l'Économie",
    "Ministre du Travail",
    "Ministre de la Santé",
    "Ministre de l'Éducation",
    "Premier Ministre",
    "Président de la République",
    "ministre",
    "gouvernement",
  ];
  const textForSearch = (rawData.text || '') + ' ' + (rawData.resumePrincipal?.join(' ') || '');
  for (const m of ministeres) {
    if (textForSearch.toLowerCase().includes(m.toLowerCase())) {
      if (!acteurs.includes(m)) {
        acteurs.push(m);
      }
    }
  }
  if (acteurs.length > 0) {
    signals.acteurs = acteurs;
  }

  const montantMatch = textForSearch.match(/(\d+[\s ]*€|\d+[\s ]*million|\d+[\s ]*milliard)/i);
  if (montantMatch) {
    signals.montant = montantMatch[1];
  }

  return signals;
}

function cleanContent(content: string): string {
  if (!content) return '';

  let cleaned = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  cleaned = cleaned
    .replace(/\[(?:numéro|num)\s+\d+\]/gi, '')
    .replace(/VOIR\s+LE\s+DOCUMENT\s+ANNEXE/gi, '')
    .replace(/Article\s+\d+/gi, '')
    .trim();

  return cleaned;
}

async function extract(
  limit: number = 100,
  saveIntermediate: boolean = true
): Promise<ExtractedItem[]> {
  const db = getDb();
  const results: ExtractedItem[] = [];

  const rawItems = db.prepare(`
    SELECT id, content_raw, source
    FROM raw_items
    WHERE status = 'new'
    LIMIT ?
  `).all(limit) as Array<{ id: string; content_raw: string; source: string }>;

  console.log(`Trouvés ${rawItems.length} items bruts à extraire`);

  const insertExtracted = db.prepare(`
    INSERT OR IGNORE INTO extracted_items (raw_item_id, content_clean, content_original, signals, status)
    VALUES (?, ?, ?, ?, 'pending')
  `);

  const updateRaw = db.prepare(`
    UPDATE raw_items SET status = 'extracted' WHERE id = ?
  `);

  for (const item of rawItems) {
    try {
      const rawData = JSON.parse(item.content_raw as string);

      let content = '';
      if (rawData.text) {
        content = rawData.text;
      } else if (rawData.content) {
        content = rawData.content;
      } else if (rawData.sections && rawData.sections.length > 0) {
        content = rawData.sections.map((s: any) => s.title).join(' - ');
      } else if (rawData.resumePrincipal && rawData.resumePrincipal.length > 0) {
        content = rawData.resumePrincipal.join('\n\n');
      }

      const content_clean = cleanContent(content);
      const signals = extractSignals(rawData);

      insertExtracted.run(
        item.id as string,
        content_clean,
        content,
        JSON.stringify(signals)
      );

      updateRaw.run(item.id);

      results.push({
        id: 0,
        raw_item_id: item.id as string,
        content_clean,
        content_original: content,
        signals,
        date_extracted: new Date().toISOString(),
      });
    } catch (error) {
      console.error(`Erreur extraction ${item.id}:`, error);
    }
  }

  if (saveIntermediate && results.length > 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(
      INTERMEDIATE_DIR,
      `extract-${timestamp}.json`
    );
    fs.writeFileSync(filepath, JSON.stringify(results, null, 2));
    console.log(`Fichier intermédiaire sauvegardé: ${filepath}`);
  }

  return results;
}

async function main() {
  const result = await extract();
  console.log(`\nExtraction terminée: ${result.length} items traités`);
  closeDb();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(console.error);
}

export { extract };
