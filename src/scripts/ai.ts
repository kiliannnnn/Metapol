import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INTERMEDIATE_DIR = path.resolve(process.cwd(), 'data/intermediate');

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'gemma3:4b';

interface AIResult {
  id: number;
  event_id: string | null;
  topic_id: string | null;
  resume_court: string;
  resume_long: string;
  impacts: string[];
  actors: string[];
  context: string;
  model_used: string;
  created_at: string;
}

async function callOllama(prompt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: string[] = [];
    const proc = spawn('curl', [
      '-s',
      `${OLLAMA_HOST}/api/generate`,
      '-d', JSON.stringify({
        model: OLLAMA_MODEL,
        prompt,
        stream: false,
        options: {
          temperature: 0.3,
          num_predict: 800,
        },
      }),
    ]);

    proc.stdout.on('data', (data) => {
      chunks.push(data.toString());
    });

    proc.on('close', (code) => {
      if (code === 0) {
        try {
          const response = JSON.parse(chunks.join(''));
          resolve(response.response || '');
        } catch {
          reject(new Error('Failed to parse Ollama response'));
        }
      } else {
        reject(new Error(`Ollama process exited with code ${code}`));
      }
    });

    proc.on('error', reject);
  });
}

function buildPrompt(params: {
  nor: string;
  titre: string;
  type_texte: string;
  etat: string;
  nor_raw: string;
  topic: string | null;
}): string {
  return `
Tu es un vulgarisateur politique français. Ta mission est d'expliquer les textes officiels de manière claire et accessible.

TEXTE À EXPLIQUER:
- Numéro NOR: ${params.nor}
- Type: ${params.type_texte}
- Titre: ${params.titre}
- État: ${params.etat}
- Topic: ${params.topic || 'Non catégorisé'}

INSTRUCTIONS:
1. Explique ce que dit ce texte en termes simples
2. Indique qui est concerné (citoyens, entreprises, fonctionnaires, etc.)
3. Précise si c'est une mesure concrète ou une mesure administrative
4. Donne le contexte si tu le connais

RÈGLES:
- Sois factuel et neutre
- N'invente pas d'informations qui ne sont pas dans le titre
- Si le texte est une simple délégation de signature ou mesure administrative, dis-le clairement
- Ne fais pas de commentaire politique

Format JSON:
{
  "resume_court": "explication en 2-3 phrases",
  "resume_long": "explication plus détaillée",
  "impacts": ["liste des impacts concrets"],
  "actors": ["personnes/organisations concernées"],
  "context": "contexte si pertinent"
}
`;
}

async function generateAI(
  limit: number = 50,
  saveIntermediate: boolean = true
): Promise<AIResult[]> {
  const db = getDb();
  const results: AIResult[] = [];

  const items = db.prepare(`
    SELECT
      e.id as extracted_id,
      e.signals,
      c.topic_id,
      t.title as topic_title,
      r.content_raw
    FROM extracted_items e
    JOIN categorizations c ON e.id = c.extracted_item_id
    LEFT JOIN topics t ON c.topic_id = t.id
    JOIN raw_items r ON e.raw_item_id = r.id
    WHERE c.status IN ('auto', 'draft')
    AND e.id NOT IN (SELECT extracted_item_id FROM ai_outputs WHERE status = 'published')
    LIMIT ?
  `).all(limit) as Array<{
    extracted_id: number;
    signals: string;
    topic_id: string | null;
    topic_title: string | null;
    content_raw: string;
  }>;

  console.log(`Trouvés ${items.length} items à traiter avec l'IA`);

  const insertAI = db.prepare(`
    INSERT INTO ai_outputs (event_id, extracted_item_id, topic_id, resume_court, resume_long, impacts, actors, context, model_used, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')
  `);

  for (const item of items) {
    try {
      const signals = JSON.parse(item.signals || '{}');
      const rawData = JSON.parse(item.content_raw || '{}');

      const nor = signals.nor || rawData.nor || 'N/A';
      const titre = signals.titre || rawData.titles?.[0]?.title || 'Titre non disponible';
      const type_texte = signals.type_texte || rawData.nature || 'texte';
      const etat = signals.etat || rawData.etat || 'N/A';

      const prompt = buildPrompt({
        nor,
        titre,
        type_texte,
        etat,
        nor_raw: nor,
        topic: item.topic_title || item.topic_id,
      });

      console.log(`Traitement de l'item ${item.extracted_id}: ${titre.substring(0, 60)}...`);
      const response = await callOllama(prompt);

      let parsed: any = {};
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        }
      } catch (parseError) {
        console.warn(`Impossible de parser le JSON pour l'item ${item.extracted_id}, tentative d'extraction manuelle`);
        parsed = {
          resume_court: response.substring(0, 300),
          resume_long: response,
          impacts: [],
          actors: [],
          context: '',
        };
      }

      const impacts = Array.isArray(parsed.impacts) ? parsed.impacts : [];
      const actors = Array.isArray(parsed.actors) ? parsed.actors : [];

      insertAI.run(
        null,
        item.extracted_id,
        item.topic_id,
        parsed.resume_court || '',
        parsed.resume_long || '',
        JSON.stringify(impacts),
        JSON.stringify(actors),
        parsed.context || '',
        OLLAMA_MODEL
      );

      results.push({
        id: 0,
        event_id: null,
        topic_id: item.topic_id,
        resume_court: parsed.resume_court || '',
        resume_long: parsed.resume_long || '',
        impacts,
        actors,
        context: parsed.context || '',
        model_used: OLLAMA_MODEL,
        created_at: new Date().toISOString(),
      });
    } catch (error) {
      console.error(`Erreur traitement item ${item.extracted_id}:`, error);
    }
  }

  if (saveIntermediate && results.length > 0) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filepath = path.join(
      INTERMEDIATE_DIR,
      `ai-${timestamp}.json`
    );
    fs.writeFileSync(filepath, JSON.stringify(results, null, 2));
    console.log(`Fichier intermédiaire sauvegardé: ${filepath}`);
  }

  return results;
}

async function main() {
  const result = await generateAI();
  console.log(`\nTraitement IA terminé: ${result.length} items traités`);
  closeDb();
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(console.error);
}

export { generateAI };
