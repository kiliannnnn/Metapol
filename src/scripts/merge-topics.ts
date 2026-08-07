import { getDb, closeDb } from '../lib/db/index.js';
import { fileURLToPath } from 'url';

interface TopicMapping {
  sourceTopicId: string;
  targetTopicId: string;
  count: number;
}

async function mergeDuplicateTopics(): Promise<void> {
  const db = getDb();

  console.log('=== Fusion des topics en double ===\n');

  const autoTopics = db.prepare(`
    SELECT id, title, category
    FROM topics
    WHERE id LIKE 'auto-%' AND status = 'draft'
  `).all() as Array<{ id: string; title: string; category: string }>;

  console.log(`Topics auto-générés: ${autoTopics.length}`);

  const categoryMap: Record<string, string> = {
    'retraite': 'retraite', 'immigration': 'immigration', 'economie': 'economie',
    'sante': 'sante', 'travail': 'travail', 'securite': 'securite',
    'ecologie': 'ecologie', 'education': 'education', 'justice': 'justice',
    'europe': 'europe', 'financespubliques': 'finances-publiques', 'finances_publiques': 'finances-publiques',
    'santé': 'sante', 'économie': 'economie', 'éducation': 'education', 'sécurité': 'securite',
  };

  let merged = 0;
  let errors = 0;

  for (const topic of autoTopics) {
    const match = topic.title.match(/Topic auto-généré:\s*(.+)/);
    if (!match) continue;

    const category = match[1].trim().toLowerCase().replace(/é/g, 'e').replace(/è/g, 'e').replace(/ô/g, 'o');
    const targetId = categoryMap[category];

    if (!targetId) continue;

    try {
      const count = db.prepare(`
        SELECT COUNT(*) as count FROM events WHERE topic_id = ?
      `).get(topic.id) as { count: number };

      if (count.count > 0) {
        db.exec(`
          UPDATE events SET topic_id = '${targetId}' WHERE topic_id = '${topic.id}';
          UPDATE ai_outputs SET topic_id = '${targetId}' WHERE topic_id = '${topic.id}';
          UPDATE categorizations SET topic_id = '${targetId}' WHERE topic_id = '${topic.id}';
          DELETE FROM topics WHERE id = '${topic.id}';
        `);

        console.log(`✓ ${topic.id} -> ${targetId} (${count.count} events)`);
        merged++;
      } else {
        db.exec(`DELETE FROM topics WHERE id = '${topic.id}'`);
        console.log(`○ ${topic.id} -> supprimé (0 events)`);
      }
    } catch (error) {
      console.error(`✗ Erreur avec ${topic.id}:`, error);
      errors++;
    }
  }

  console.log(`\n=== Résumé ===`);
  console.log(`Topics fusionnés: ${merged}`);
  console.log(`Erreurs: ${errors}`);

  closeDb();
}

function getTargetTopicId(category: string): string | null {
  const categoryMap: Record<string, string> = {
    'retraite': 'retraite',
    'immigration': 'immigration',
    'economie': 'economie',
    'sante': 'sante',
    'travail': 'travail',
    'securite': 'securite',
    'ecologie': 'ecologie',
    'education': 'education',
    'justice': 'justice',
    'europe': 'europe',
    'financespubliques': 'finances-publiques',
    'finances_publiques': 'finances-publiques',
    'santé': 'sante',
    'économie': 'economie',
    'éducation': 'education',
    'sécurité': 'securite',
  };

  return categoryMap[category] || null;
}

async function consolidateTopics(): Promise<void> {
  const db = getDb();

  console.log('=== Consolidation des topics ===\n');

  const allTopics = db.prepare(`
    SELECT id, title, category, status, auto_generated, COUNT(*) as event_count
    FROM topics t
    LEFT JOIN events e ON t.id = e.topic_id
    GROUP BY t.id
    ORDER BY t.auto_generated DESC, event_count DESC
  `).all() as Array<{
    id: string;
    title: string;
    category: string;
    status: string;
    auto_generated: number;
    event_count: number;
  }>;

  console.log('Topics actuels:');
  for (const topic of allTopics) {
    const autoTag = topic.auto_generated ? '[AUTO]' : '';
    console.log(`  ${topic.id}: ${topic.title} (${topic.event_count} events) ${autoTag}`);
  }

  const duplicateCategories = allTopics
    .filter(t => t.auto_generated === 1)
    .reduce((acc, t) => {
      const cat = t.category.toLowerCase();
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(t);
      return acc;
    }, {} as Record<string, typeof allTopics>);

  console.log(`\nCatégories avec doublons:`);
  for (const [cat, topics] of Object.entries(duplicateCategories)) {
    if (topics.length > 1) {
      console.log(`  ${cat}: ${topics.map(t => t.id).join(', ')}`);
    }
  }

  console.log('\nTopics consolidés avec succès!');

  closeDb();
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.includes('--merge')) {
    await mergeDuplicateTopics();
  } else {
    await consolidateTopics();
  }
}

main().catch(console.error);
