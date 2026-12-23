import express from 'express';
import cors from 'cors';
import { createStore } from './store.js';
import { validateTask } from './validate.js';

export function createApp(store = createStore()) {
  const app = express();
  app.use(cors({ origin: ['http://localhost:5173'] }));
  app.use(express.json());

  // tiny request logger (middleware)
  app.use((req, _res, next) => {
    if (process.env.NODE_ENV !== 'test') console.log(`${req.method} ${req.originalUrl}`);
    next();
  });

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  // GET /api/tasks?status=todo&priority=high&sprint=1&q=login
  app.get('/api/tasks', (req, res) => {
    const { status, priority, sprint, q } = req.query;
    let items = store.list();
    if (status) items = items.filter((t) => t.status === status);
    if (priority) items = items.filter((t) => t.priority === priority);
    if (sprint) items = items.filter((t) => String(t.sprint) === String(sprint));
    if (q) items = items.filter((t) => t.title.toLowerCase().includes(String(q).toLowerCase()));
    res.json(items);
  });

  app.get('/api/tasks/:id', (req, res) => {
    const task = store.get(req.params.id);
    if (!task) return res.status(404).json({ message: `Task ${req.params.id} not found` });
    res.json(task);
  });

  app.post('/api/tasks', (req, res) => {
    const { errors, value } = validateTask(req.body ?? {});
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
    const task = store.create(value);
    res.status(201).location(`/api/tasks/${task.id}`).json(task);
  });

  // PUT replaces all editable fields, PATCH changes only the ones sent
  app.put('/api/tasks/:id', (req, res) => {
    if (!store.get(req.params.id)) return res.status(404).json({ message: `Task ${req.params.id} not found` });
    const { errors, value } = validateTask(req.body ?? {});
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
    res.json(store.update(req.params.id, value));
  });

  app.patch('/api/tasks/:id', (req, res) => {
    if (!store.get(req.params.id)) return res.status(404).json({ message: `Task ${req.params.id} not found` });
    const { errors, value } = validateTask(req.body ?? {}, { partial: true });
    if (Object.keys(errors).length) return res.status(400).json({ message: 'Validation failed', errors });
    res.json(store.update(req.params.id, value));
  });

  app.delete('/api/tasks/:id', (req, res) => {
    if (!store.remove(req.params.id)) return res.status(404).json({ message: `Task ${req.params.id} not found` });
    res.status(204).end();
  });

  // Unknown API route
  app.use('/api', (_req, res) => res.status(404).json({ message: 'Route not found' }));

  // Invalid JSON and any other error -> JSON response, never an HTML stack trace
  app.use((err, _req, res, _next) => {
    if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON body' });
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  });
  return app;
}
