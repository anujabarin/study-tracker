// backend/server.js
const express = require('express');
const cors = require('cors');
require('./db'); // Initialize database

const { router: authRouter } = require('./routes/auth');
const sessionRoutes = require('./routes/sessions');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parses JSON request bodies

// Debug log for every request
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/sessions', sessionRoutes);

// Start server
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});