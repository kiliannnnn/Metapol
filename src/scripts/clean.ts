import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

function cleanDatabase() {
  const db = getDb();

  console.log('Nettoyage de la base de données...\n');

  const tables = [
    'ai_outputs',
    'categorizations',
    'extracted_items',
    'events',
    'raw_items',
  ];

  for (const table of tables) {
    const result = db.prepare(`DELETE FROM ${table}`).run();
    console.log(`  ${table}: ${result.changes} ligne(s) supprimée(s)`);
  }

  console.log('\nTables préservées:');
  console.log('  - topics (topics core + auto-générés)');
  console.log('  - texts (textes de loi)');
  console.log('  - articles (articles de loi)');
  console.log('  - config, import_logs, pipeline_queue');

  closeDb();
}

function cleanIntermediateFiles() {
  console.log('\nNettoyage des fichiers intermédiaires...\n');

  if (!fs.existsSync(INTERMEDIATE_DIR)) {
    console.log('  Aucun dossier intermediate trouvé.');
    return;
  }

  const files = fs.readdirSync(INTERMEDIATE_DIR);
  let deletedCount = 0;
  let totalSize = 0;

  for (const file of files) {
    const filepath = path.join(INTERMEDIATE_DIR, file);
    const stats = fs.statSync(filepath);
    
    fs.unlinkSync(filepath);
    deletedCount++;
    totalSize += stats.size;
  }

  const sizeMB = (totalSize / (1024 * 1024)).toFixed(2);
  console.log(`  ${deletedCount} fichier(s) supprimé(s)`);
  console.log(`  Espace libéré: ${sizeMB} MB`);
}

async function main() {
  console.log('=== Script de Nettoyage Métapol ===\n');

  cleanDatabase();
  cleanIntermediateFiles();

  console.log('\n=== Nettoyage terminé ===');
}

main().catch(console.error);
