import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(process.cwd(), 'data/metapol.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    initSchema();
  }
  return db;
}

function initSchema() {
  const database = getDb();

  database.exec(`
    -- TEXTES (codes, lois, décrets consolidés)
    CREATE TABLE IF NOT EXISTS texts (
      id TEXT PRIMARY KEY,
      cid TEXT UNIQUE,
      title TEXT,
      type TEXT,
      status TEXT,
      date_signature DATE,
      date_publication DATE,
      date_version DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- ARTICLES (articles de loi individuels)
    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      cid TEXT,
      text_id TEXT NOT NULL,
      num TEXT,
      title TEXT,
      content TEXT,
      legal_status TEXT,
      date_begin DATE,
      date_end DATE,
      created_at TIMESTAMP,
      updated_at TIMESTAMP,
      FOREIGN KEY(text_id) REFERENCES texts(id)
    );

    -- ITEMS BRUTS (données fetchées)
    CREATE TABLE IF NOT EXISTS raw_items (
      id TEXT PRIMARY KEY,
      source TEXT,
      article_id TEXT,
      content_raw TEXT,
      content_clean TEXT,
      date_fetch TIMESTAMP,
      status TEXT DEFAULT 'new',
      sources_list TEXT,
      FOREIGN KEY(article_id) REFERENCES articles(id)
    );

    -- ITEMS EXTRAITS (données nettoyées + métadonnées)
    CREATE TABLE IF NOT EXISTS extracted_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      raw_item_id TEXT UNIQUE,
      content_clean TEXT,
      signals TEXT,
      date_extracted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'pending',
      FOREIGN KEY(raw_item_id) REFERENCES raw_items(id)
    );

    -- TOPICS (sujets politiques)
    CREATE TABLE IF NOT EXISTS topics (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE,
      title TEXT,
      description TEXT,
      category TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      auto_generated INTEGER DEFAULT 0,
      reviewed_at TIMESTAMP,
      status TEXT DEFAULT 'draft'
    );

    -- CATEGORIZATION (liaison items -> topics)
    CREATE TABLE IF NOT EXISTS categorizations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      extracted_item_id INTEGER,
      topic_id TEXT,
      confidence_score REAL,
      category_method TEXT,
      date_categorized TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'pending',
      FOREIGN KEY(extracted_item_id) REFERENCES extracted_items(id),
      FOREIGN KEY(topic_id) REFERENCES topics(id)
    );

    -- EVENTS (événements politiques)
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      topic_id TEXT,
      article_id TEXT,
      raw_item_id TEXT,
      type TEXT,
      date_event DATE,
      title TEXT,
      description TEXT,
      source_url TEXT,
      importance_score REAL DEFAULT 0.5,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(topic_id) REFERENCES topics(id),
      FOREIGN KEY(article_id) REFERENCES articles(id),
      FOREIGN KEY(raw_item_id) REFERENCES raw_items(id)
    );

    -- AI OUTPUTS (résumés vulgarisés)
    CREATE TABLE IF NOT EXISTS ai_outputs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id TEXT,
      extracted_item_id INTEGER,
      topic_id TEXT,
      resume_court TEXT,
      resume_long TEXT,
      impacts TEXT,
      actors TEXT,
      context TEXT,
      model_used TEXT,
      temperature REAL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'draft',
      reviewed_at TIMESTAMP,
      FOREIGN KEY(event_id) REFERENCES events(id),
      FOREIGN KEY(extracted_item_id) REFERENCES extracted_items(id),
      FOREIGN KEY(topic_id) REFERENCES topics(id)
    );

    -- IMPORT LOGS (traçabilité des imports)
    CREATE TABLE IF NOT EXISTS import_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_name TEXT,
      import_type TEXT,
      file_path TEXT,
      import_count INTEGER,
      update_count INTEGER,
      started_at TIMESTAMP,
      completed_at TIMESTAMP,
      status TEXT,
      error_message TEXT
    );

    -- PIPELINE QUEUE (gestion des tâches)
    CREATE TABLE IF NOT EXISTS pipeline_queue (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      step TEXT,
      item_id TEXT,
      status TEXT DEFAULT 'pending',
      retry_count INTEGER DEFAULT 0,
      error_message TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      started_at TIMESTAMP,
      completed_at TIMESTAMP
    );

    -- CONFIGURATION (paramètres du pipeline)
    CREATE TABLE IF NOT EXISTS config (
      key TEXT PRIMARY KEY,
      value TEXT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  database.exec(`
    CREATE INDEX IF NOT EXISTS idx_articles_text_id ON articles(text_id);
    CREATE INDEX IF NOT EXISTS idx_articles_legal_status ON articles(legal_status);
    CREATE INDEX IF NOT EXISTS idx_articles_num ON articles(num);
    CREATE INDEX IF NOT EXISTS idx_articles_cid ON articles(cid);

    CREATE INDEX IF NOT EXISTS idx_raw_items_status ON raw_items(status);
    CREATE INDEX IF NOT EXISTS idx_raw_items_source ON raw_items(source);
    CREATE INDEX IF NOT EXISTS idx_raw_items_date_fetch ON raw_items(date_fetch);

    CREATE INDEX IF NOT EXISTS idx_topics_slug ON topics(slug);
    CREATE INDEX IF NOT EXISTS idx_topics_category ON topics(category);
    CREATE INDEX IF NOT EXISTS idx_topics_status ON topics(status);

    CREATE INDEX IF NOT EXISTS idx_categorizations_extracted_item ON categorizations(extracted_item_id);
    CREATE INDEX IF NOT EXISTS idx_categorizations_topic ON categorizations(topic_id);

    CREATE INDEX IF NOT EXISTS idx_events_topic_id ON events(topic_id);
    CREATE INDEX IF NOT EXISTS idx_events_date_event ON events(date_event);
    CREATE INDEX IF NOT EXISTS idx_events_type ON events(type);

    CREATE INDEX IF NOT EXISTS idx_ai_outputs_event_id ON ai_outputs(event_id);
    CREATE INDEX IF NOT EXISTS idx_ai_outputs_status ON ai_outputs(status);

    CREATE INDEX IF NOT EXISTS idx_pipeline_queue_step ON pipeline_queue(step);
    CREATE INDEX IF NOT EXISTS idx_pipeline_queue_status ON pipeline_queue(status);
  `);

  console.log('Database schema initialized');
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}
