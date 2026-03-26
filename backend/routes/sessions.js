// backend/routes/sessions.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const { authMiddleware } = require('./auth');

// CREATE SESSION
router.post('/', authMiddleware, (req, res) => {
  const { title, description, start_time, end_time } = req.body;
  const user_id = req.userId;

  db.run(
    `INSERT INTO sessions (user_id, title, description, start_time, end_time) VALUES (?, ?, ?, ?, ?)`,
    [user_id, title, description, start_time, end_time],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Session created", sessionId: this.lastID });
    }
  );
});

// GET ALL SESSIONS FOR USER
router.get('/', authMiddleware, (req, res) => {
  const user_id = req.userId;

  db.all(
    `SELECT * FROM sessions WHERE user_id = ? ORDER BY start_time DESC`,
    [user_id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

module.exports = router;