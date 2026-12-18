'use strict';
/* Express app for the NAVA API. No listen() here: index.js does that for local
   development, and a host can require this file and mount the router itself. */
const express = require('express');
const cors = require('cors');
const navaRouter = require('./routes/nava');

const app = express();

app.use(cors());
app.use(express.json({ limit: '256kb' }));

app.get('/health', (req, res) => res.json({ ok: true, service: 'nava-api' }));

// Self-contained router: the host mounts it at /api/nava.
app.use('/api/nava', navaRouter);

// Optional static serving of the built front end (handy for one-box demos).
app.use(express.static(require('path').join(__dirname, '..'), { index: 'index.html' }));

app.use((req, res) => res.status(404).json({ error: 'not found' }));

module.exports = app;
