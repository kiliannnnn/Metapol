import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

const TOPIC_KEYWORDS: Record<string, string[]> = {
  retraite: [
    'retraite', 'pension', 'âge de départ', 'annuités', 'cotisation',
    'régime général', 'agirc', 'arrco', 'solidarité', 'carrière'
  ],
  immigration: [
    'immigration', 'migrant', 'réfugié', 'asile', 'naturalisation',
    'titre de séjour', 'frontière', 'immigré', 'ode', 'allocation',
    'étranger', 'asile'
  ],
  economie: [
    'économie', 'croissance', 'pib', 'inflation', 'entreprise',
    'commerce', 'export', 'import', 'industrie', 'concurrence',
    'économique', 'entreprises'
  ],
  sante: [
    'santé', 'hôpital', 'médecin', 'soins', 'assurance maladie',
    'médicament', 'vaccin', 'prévention', 'ars', 'clinique',
    'sanitaire', 'santé publique'
  ],
  travail: [
    'travail', 'emploi', 'chômage', 'licenciement', 'cdd', 'cdi',
    'smic', 'convention collective', 'syndicat', 'prudhommes',
    'formation professionnelle', 'apprentissage', 'inspecteur du travail'
  ],
  securite: [
    'sécurité', 'police', 'délinquance', 'criminalité', 'vole',
    'violence', 'radicalisation', 'renseignement', 'garde à vue',
    'sécurité intérieure', 'prévention', 'délinquance'
  ],
  ecologie: [
    'écologie', 'environnement', 'climat', 'énergie', 'carbone',
    'transition écologique', 'biodiversité', 'polluant', 'émission',
    'climatique', 'développement durable'
  ],
  education: [
    'éducation', 'école', 'université', 'formation', 'étudiant',
    'lycée', 'collège', 'enseignant', 'programme scolaire', 'baccalauréat',
    'enseignement', 'diplôme'
  ],
  justice: [
    'justice', 'tribunal', 'prison', 'peine', 'magistrat',
    'procédure pénale', 'garde à vue', 'instruction', 'parquet',
    'judiciaire', 'juridiction'
  ],
  europe: [
    'europe', 'union européenne', 'ue', 'bruxelles', 'directive',
    'règlement européen', 'traité', 'commission européenne',
    'européen', 'communauté européenne'
  ],
  finances_publiques: [
    'budget', 'dette publique', 'impôt', 'taxe', 'fiscalité',
    'dépenses publiques', 'trésor', 'cour des comptes',
    'finances publiques', 'collectivités territoriales'
  ],
};

interface CategorizationResult {
  id: number;
  extracted_item_id: number;
  topic_id: string | null;
  confidence_score: number;
  category_method: string;
  date_categorized: string;
}

function calculateConfidence(
  text: string,
  topic: string,
  keywords: string[]
): number {
  if (!text || text.length === 0) return 0;

  const lowerText = text.toLowerCase();
  let matchCount = 0;
  let totalWeight = 0;

  for (const keyword of keywords) {
    totalWeight += 1;
    if (lowerText.includes(keyword.toLowerCase())) {
      matchCount++;
    }
  }

  if (totalWeight === 0) return 0;

  const matchRatio = matchCount / totalWeight;

  const bonusForExactMatch = keywords.some(kw =>
    lowerText.includes(kw) && lowerText.split(' ').some(w => w === kw.toLowerCase())
  ) ? 0.3 : 0;

  const score = Math.min(1, matchRatio + bonusForExactMatch);

  return Math.round(score * 100) / 100;
}

async function categorize(
  limit: number = 100,
  saveIntermediate: boolean = true
): Promise<CategorizationResult[]> {
  const db = getDb();
  const results: CategorizationResult[] = [];

  const extractedItems = db.prepare(`
    SELECT e.id, e.raw_item_id, e.content_clean, e.signals, r.content_raw
    FROM extracted_items e
    JOIN raw_items r ON e.raw_item_id = r.id
    WHERE e.status = 'pending'
    LIMIT ?
  `).all(limit) as Array<{
    id: number;
    raw_item_id: string;
    content_clean: string;
    signals: string;
    content_raw: string;
  }>;

  console.log(`Trouvés ${extractedItems.length} items à catégoriser`);

  const insertCategorization = db.prepare(`
    INSERT INTO categorizations (extracted_item_id, topic_id, confidence_score, category_method, status)
    VALUES (?, ?, ?, ?, ?)
  `);

  const updateExtracted = db.prepare(`
    UPDATE extracted_items SET status = 'categorized' WHERE id = ?
  `);

  const insertTopic = db.prepare(`
    INSERT OR IGNORE INTO topics (id, slug, title, description, category, auto_generated, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const getTopicById = db.prepare(`SELECT id, title FROM topics WHERE id = ?`);

  for (const item of extractedItems) {
    try {
      const signals = JSON.parse(item.signals || '{}');
      const title = signals.titre || '';
      const content = item.content_clean || '';

      const textForMatching = title + ' ' + content;

      let bestTopic: string | null = null;
      let bestConfidence = 0;

      for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
        const confidence = calculateConfidence(textForMatching, topic, keywords);

        if (confidence > bestConfidence) {
          bestConfidence = confidence;
          bestTopic = topic;
        }
      }

      let topicId: string | null = null;
      let status = 'pending';

      if (bestConfidence >= 0.85 && bestTopic) {
        topicId = bestTopic;
        status = 'auto';
      } else if (bestConfidence >= 0.3 && bestTopic) {
        const existingTopic = getTopicById.get(bestTopic) as { id: string; title: string } | undefined;
        
        if (existingTopic) {
          topicId = bestTopic;
          status = 'auto';
        } else {
          const slug = `auto-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
          topicId = slug;
          status = 'draft';

          try {
            insertTopic.run(
              slug,
              slug,
              `Topic auto-généré: ${bestTopic}`,
              'Topic créé automatiquement par le système',
              bestTopic,
              1,
              'draft'
            );
          } catch {
            console.warn(`Impossible de créer le topic draft pour ${item.id}`);
          }
        }
      } else {
        status = 'review_needed';
      }

      insertCategorization.run(
        item.id,
        topicId,
        bestConfidence,
        'keyword_matching',
        status
      );

      updateExtracted.run(item.id);

      results.push({
        id: 0,
        extracted_item_id: item.id,
        topic_id: topicId,
        confidence_score: bestConfidence,
        category_method: 'keyword_matching',
        date_categorized: new Date().toISOString(),
      });
    } catch (error) {
      console.error(`Erreur catégorisation ${item.id}:`, error);
    }
  }

  if (saveIntermediate && results.length > 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(
      INTERMEDIATE_DIR,
      `categorize-${timestamp}.json`
    );
    fs.writeFileSync(filepath, JSON.stringify(results, null, 2));
    console.log(`Fichier intermédiaire sauvegardé: ${filepath}`);
  }

  return results;
}

async function main() {
  const result = await categorize();
  console.log(`\nCatégorisation terminée: ${result.length} items traités`);
  closeDb();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(console.error);
}

export { categorize };
