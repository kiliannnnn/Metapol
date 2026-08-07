import { getDb, closeDb } from '../lib/db/index.js';

const CORE_TOPICS = [
  {
    id: 'retraite',
    slug: 'retraite',
    title: 'Retraites',
    description: 'Tout ce qui concerne le système de retraite français, les réformes et les ages de départ.',
    category: 'social',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'immigration',
    slug: 'immigration',
    title: 'Immigration',
    description: 'Politiques d\'immigration, asile, intégration et contrôle des frontières.',
    category: 'social',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'economie',
    slug: 'economie',
    title: 'Économie',
    description: 'Politique économique, croissance, emploi, consommation et entreprises.',
    category: 'economie',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'sante',
    slug: 'sante',
    title: 'Santé',
    description: 'Politique de santé publique, système de soins, médicaments et prévention.',
    category: 'social',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'travail',
    slug: 'travail',
    title: 'Travail',
    description: 'Droit du travail, emploi, chômage, formation professionnelle et relations sociales.',
    category: 'social',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'securite',
    slug: 'securite',
    title: 'Sécurité',
    description: 'Sécurité intérieure, police, justice, lutte contre la délinquance et radicalisation.',
    category: 'securite',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'ecologie',
    slug: 'ecologie',
    title: 'Écologie',
    description: 'Environnement, transition écologique, énergie, climat et biodiversité.',
    category: 'environnement',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'education',
    slug: 'education',
    title: 'Éducation',
    description: 'Système éducatif, école, universités, formation et insertion professionnelle.',
    category: 'education',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'justice',
    slug: 'justice',
    title: 'Justice',
    description: 'Réforme de la justice, procédure pénale, prisons et accès au droit.',
    category: 'institutions',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'europe',
    slug: 'europe',
    title: 'Europe',
    description: 'Politique européenne, relations avec l\'UE, traités et financements.',
    category: 'international',
    auto_generated: false,
    status: 'published'
  },
  {
    id: 'finances-publiques',
    slug: 'finances-publiques',
    title: 'Finances Publiques',
    description: 'Budget de l\'État, dette publique, impots et dépenses publiques.',
    category: 'economie',
    auto_generated: false,
    status: 'published'
  }
];

function seedTopics() {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO topics (id, slug, title, description, category, auto_generated, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  for (const topic of CORE_TOPICS) {
    stmt.run(
      topic.id,
      topic.slug,
      topic.title,
      topic.description,
      topic.category,
      topic.auto_generated ? 1 : 0,
      topic.status
    );
  }

  console.log(`Seeded ${CORE_TOPICS.length} core topics`);
  closeDb();
}

seedTopics();
