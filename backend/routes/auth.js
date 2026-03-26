// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET = "studytrackersecret";

// REGISTER
router.post('/register', async (req, res) => {
  console.log("Register route hit"); // Debug log
  const { username, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, hashedPassword],
      function (err) {
        if (err) {
          console.log("Error inserting user:", err.message);
          return res.status(400).json({ error: "User already exists" });
        }

        console.log("User inserted with ID:", this.lastID);
        res.json({ message: "User registered successfully" });
      }
    );
  } catch (error) {
    console.log("Error in register:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// LOGIN
router.post('/login', (req, res) => {
  console.log("Login route hit"); // Debug

  const { username, password } = req.body;

  db.get(
    'SELECT * FROM users WHERE username = ?',
    [username],
    async (err, user) => {
      if (err) {
        console.log("DB error:", err);
        return res.status(500).json({ error: "Server error" });
      }

      if (!user) {
        console.log("User not found");
        return res.status(400).json({ error: "Invalid credentials" });
      }

      const isValid = await bcrypt.compare(password, user.password);

      if (!isValid) {
        console.log("Password incorrect");
        return res.status(400).json({ error: "Invalid credentials" });
      }

      const token = jwt.sign({ userId: user.id }, SECRET);

      console.log("Login successful, token generated");
      res.json({ token });
    }
  );
});

// Auth middleware
function authMiddleware(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    console.log("No auth header");
    return res.status(401).json({ error: "Unauthorized" });
  }

  const token = authHeader.split(' ')[1];
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      console.log("Invalid token");
      return res.status(401).json({ error: "Unauthorized" });
    }

    req.userId = decoded.userId;
    next();
  });
}

module.exports = { router, authMiddleware };