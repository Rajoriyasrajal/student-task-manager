import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('tasks.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

export function addTask(title) {
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO tasks (title) VALUES (?)', [title], function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, title });
      }
    });
  });
}

export function getAllTasks() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM tasks ORDER BY created_at DESC', (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows || []);
      }
    });
  });
}

export default db;
