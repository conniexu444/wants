import Database from 'better-sqlite3';
import path from 'path';

export interface Want {
  id: number;
  phrase: string;
  count: number;
  created_at: string;
  last_said_at: string;
}

class WantsDatabase {
  private db: Database.Database;

  constructor() {
    const dbPath = path.join(__dirname, '..', 'wants.db');
    this.db = new Database(dbPath);
    this.init();
  }

  private init() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS wants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        phrase TEXT NOT NULL UNIQUE,
        count INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_said_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  addOrUpdateWant(phrase: string): Want {
    const normalized = phrase.trim().toLowerCase();

    const existing = this.db.prepare('SELECT * FROM wants WHERE phrase = ?').get(normalized) as Want | undefined;

    if (existing) {
      const stmt = this.db.prepare(`
        UPDATE wants
        SET count = count + 1, last_said_at = CURRENT_TIMESTAMP
        WHERE phrase = ?
      `);
      stmt.run(normalized);
      return this.db.prepare('SELECT * FROM wants WHERE phrase = ?').get(normalized) as Want;
    } else {
      const stmt = this.db.prepare(`
        INSERT INTO wants (phrase) VALUES (?)
      `);
      const result = stmt.run(normalized);
      return this.db.prepare('SELECT * FROM wants WHERE id = ?').get(result.lastInsertRowid) as Want;
    }
  }

  getAllWants(): Want[] {
    return this.db.prepare('SELECT * FROM wants ORDER BY count DESC, last_said_at DESC').all() as Want[];
  }

  deleteWant(id: number): boolean {
    const result = this.db.prepare('DELETE FROM wants WHERE id = ?').run(id);
    return result.changes > 0;
  }

  close() {
    this.db.close();
  }
}

export default WantsDatabase;
