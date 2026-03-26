// backend/db.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./studytracker.db', (err) => {
  if (err) {
    console.error('DB opening error:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create users table
db.run(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT
)`);

// Create sessions table
db.run(`CREATE TABLE IF NOT EXISTS sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  title TEXT,
  description TEXT,
  start_time TEXT,
  end_time TEXT,
  FOREIGN KEY(user_id) REFERENCES users(id)
)`);

module.exports = db;