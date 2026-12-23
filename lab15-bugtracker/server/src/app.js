import express from 'express';
import cors from 'cors';
import { createBugStore } from './store.js';
import { validateBug } from './validate.js';

export function createApp(store = createBugStore()) {
  const app = express();
  const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(cors({ origin: allowedOrigins }));
  app.use(express.json());

  app.use((req, _res, next) => {
    if (process.env.NODE_ENV !== 'test') {
      console.log(`${req.method} ${req.originalUrl}`);
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'bugtracker-api' });
  });

  // GET /api/bugs?status=open&severity=high&sprint=1&q=login
  app.get('/api/bugs', (req, res) => {
    const { status, severity, sprint, q } = req.query;
    let items = store.list();
    if (status) items = items.filter((b) => b.status === status);
    if (severity) items = items.filter((b) => b.severity === severity);
    if (sprint) items = items.filter((b) => String(b.sprint) === String(sprint));
    if (q) {
      const needle = String(q).toLowerCase();
      items = items.filter((b) => b.title.toLowerCase().includes(needle));
    }
    res.json(items);
  });

  app.get('/api/bugs/:id', (req, res) => {
    const bug = store.get(req.params.id);
    if (!bug) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    res.json(bug);
  });

  app.post('/api/bugs', (req, res) => {
    const { errors, value } = validateBug(req.body ?? {});
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    const bug = store.create(value);
    res.status(201).location(`/api/bugs/${bug.id}`).json(bug);
  });

  app.put('/api/bugs/:id', (req, res) => {
    if (!store.get(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    const { errors, value } = validateBug(req.body ?? {});
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    res.json(store.update(req.params.id, value));
  });

  app.patch('/api/bugs/:id', (req, res) => {
    if (!store.get(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    const { errors, value } = validateBug(req.body ?? {}, { partial: true });
    if (Object.keys(errors).length) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    res.json(store.update(req.params.id, value));
  });

  app.delete('/api/bugs/:id', (req, res) => {
    if (!store.remove(req.params.id)) {
      return res.status(404).json({ message: `Bug ${req.params.id} not found` });
    }
    res.status(204).end();
  });

  // Unknown API routes always return JSON
  app.use('/api', (_req, res) => {
    res.status(404).json({ message: 'Route not found' });
  });

  // Malformed JSON and unexpected errors return JSON
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ message: 'Invalid JSON body' });
    }
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  });

  return app;
}
