import { getDb, closeDb } from '../lib/db/index.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const LEGIFRANCE_API_URL = process.env.LEGIFRANCE_API_URL || 'https://api.piste.gouv.fr/dila/legifrance/lf-engine-app';
const LEGIFRANCE_OAUTH_URL = process.env.LEGIFRANCE_OAUTH_URL || 'https://oauth.piste.gouv.fr/api/oauth/token';

let accessToken: string | null = null;
let tokenExpiresAt = 0;

async function getAccessToken(): Promise<string> {
  if (accessToken && Date.now() < tokenExpiresAt) {
    return accessToken;
  }

  const clientId = process.env.CLIENT_ID;
  const clientSecret = process.env.CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('CLIENT_ID / CLIENT_SECRET missing in .env');
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch(LEGIFRANCE_OAUTH_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      scope: 'openid',
    }),
  });

  if (!res.ok) {
    throw new Error(`OAuth failed: ${await res.text()}`);
  }

  const data = await res.json() as { access_token: string; expires_in: number };
  accessToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;

  return accessToken;
}

interface EnrichedItem {
  nor: string;
  titre: string;
  nature: string;
  date_publication: string;
  contenu: string;
  resume_principal: string[];
  etat: string;
}

async function fetchByNor(nor: string): Promise<EnrichedItem | null> {
  try {
    const token = await getAccessToken();

    const body = {
      fond: 'LODA_DATE',
      recherche: {
        criteres: [
          {
            typeChamp: 'NOR',
            criteres: [{ typeRecherche: 'EGALE', valeur: nor }],
            operateur: 'ET',
          },
        ],
        filtres: [],
        pageNumber: 1,
        pageSize: 1,
        operateur: 'ET',
        sort: 'PUBLICATION_DATE_DESC',
      },
    };

    const res = await fetch(`${LEGIFRANCE_API_URL}/search`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) return null;

    const data = await res.json();
    const result = data.results?.[0];

    if (!result) return null;

    return {
      nor: nor,
      titre: result.titles?.[0]?.title || '',
      nature: result.nature || '',
      date_publication: result.datePublication || '',
      contenu: result.text || '',
      resume_principal: result.resumePrincipal || [],
      etat: result.etat || '',
    };
  } catch (error) {
    console.error(`  Error fetching ${nor}:`, error);
    return null;
  }
}

async function main() {
  const timelinePath = 'data/timeline.json';
  
  if (!fs.existsSync(timelinePath)) {
    console.log('Timeline file not found. Run build-timeline.ts first.');
    process.exit(1);
  }

  const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf-8'));
  const db = getDb();

  const checkExisting = db.prepare(`SELECT id, content_raw, source FROM raw_items`);
  const existingApiNors = new Set<string>();
  const existingDumpNors = new Set<string>();
  const rawItems = checkExisting.all() as any[];
  for (const row of rawItems) {
    try {
      const data = JSON.parse(row.content_raw);
      if (data.nor) {
        if (row.source === 'legifrance-api') {
          existingApiNors.add(data.nor);
        } else {
          existingDumpNors.add(data.nor);
        }
      }
    } catch {}
  }

  console.log(`Timeline: ${timeline.length} items`);
  console.log(`Existing API data: ${existingApiNors.size} NORs`);
  console.log(`Existing dump data: ${existingDumpNors.size} NORs`);

  interface TimelineItem {
    nor?: string;
  }

  const nedsEnrichment: TimelineItem[] = (timeline as TimelineItem[]).filter((item: TimelineItem) => {
    const nor = item.nor;
    if (!nor) return false;
    if (existingApiNors.has(nor)) return false;
    return true;
  });

  console.log(`Items needing enrichment: ${nedsEnrichment.length}\n`);

  if (nedsEnrichment.length === 0) {
    console.log('No items to enrich. All timeline items already have API data.');
    closeDb();
    return;
  }

  let enriched = 0;
  let alreadyComplete = 0;
  let errors = 0;
  const insertRaw = db.prepare(`INSERT OR IGNORE INTO raw_items (id, content_raw, source) VALUES (?, ?, 'legifrance-api')`);

  for (const item of nedsEnrichment) {
    const nor = item.nor;

    if (!nor) continue;

    if (existingApiNors.has(nor)) {
      alreadyComplete++;
      continue;
    }

    console.log(`Fetching ${nor}...`);
    
    const enrichedData = await fetchByNor(nor);
    
    if (enrichedData) {
      const id = `enriched-${nor}`;
      insertRaw.run(id, JSON.stringify(enrichedData));
      enriched++;
    } else {
      console.log(`  Failed to fetch ${nor}`);
      errors++;
    }

    if (enriched % 10 === 0) {
      console.log(`\nProgress: ${enriched}/${nedsEnrichment.length}`);
      console.log(`  Enriched: ${enriched}, Already complete: ${alreadyComplete}, Errors: ${errors}\n`);
    }
  }

  console.log('\n=== Résumé ===');
  console.log(`Total timeline items: ${timeline.length}`);
  console.log(`Already with API data: ${alreadyComplete}`);
  console.log(`Newly enriched: ${enriched}`);
  console.log(`Errors: ${errors}`);

  closeDb();
}

main().catch(console.error);
