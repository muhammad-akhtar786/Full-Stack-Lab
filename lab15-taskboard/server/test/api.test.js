import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

process.env.NODE_ENV = 'test';
let server, base;
before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

const json = (method, path, body) =>
  fetch(base + path, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });

test('GET /health', async () => {
  const res = await fetch(base + '/health');
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});

test('GET /tasks returns seeded list and supports filters', async () => {
  const all = await (await fetch(base + '/tasks')).json();
  assert.equal(all.length, 6);
  const done = await (await fetch(base + '/tasks?status=done')).json();
  assert.ok(done.every((t) => t.status === 'done') && done.length === 1);
  const s2 = await (await fetch(base + '/tasks?sprint=2&priority=high')).json();
  assert.equal(s2.length, 1);
  const q = await (await fetch(base + '/tasks?q=LOGIN')).json();
  assert.equal(q.length, 1);
});

test('GET /tasks/:id and 404', async () => {
  assert.equal((await fetch(base + '/tasks/1')).status, 200);
  const res = await fetch(base + '/tasks/999');
  assert.equal(res.status, 404);
  assert.match((await res.json()).message, /not found/);
});

test('POST creates (201) with defaults; invalid -> 400 with field errors', async () => {
  const res = await json('POST', '/tasks', { title: '  Write tests  ' });
  assert.equal(res.status, 201);
  const t = await res.json();
  assert.equal(t.title, 'Write tests');
  assert.equal(t.status, 'todo');
  assert.ok(t.id && t.createdAt);

  const bad = await json('POST', '/tasks', { title: 'x', status: 'nope', sprint: 99 });
  assert.equal(bad.status, 400);
  const body = await bad.json();
  assert.ok(body.errors.title && body.errors.status && body.errors.sprint);
});

test('PATCH changes only sent fields; PUT validates; both 404 for unknown id', async () => {
  const p = await json('PATCH', '/tasks/3', { status: 'done' });
  assert.equal(p.status, 200);
  const t = await p.json();
  assert.equal(t.status, 'done');
  assert.equal(t.title, 'Create login page');
  assert.equal((await json('PATCH', '/tasks/3', { status: 'bad' })).status, 400);
  assert.equal((await json('PUT', '/tasks/3', { status: 'todo' })).status, 400); // title missing
  assert.equal((await json('PUT', '/tasks/3', { title: 'Renamed task', priority: 'low' })).status, 200);
  assert.equal((await json('PATCH', '/tasks/404', { status: 'done' })).status, 404);
});

test('DELETE returns 204 then 404', async () => {
  assert.equal((await fetch(base + '/tasks/4', { method: 'DELETE' })).status, 204);
  assert.equal((await fetch(base + '/tasks/4', { method: 'DELETE' })).status, 404);
  assert.equal((await fetch(base + '/tasks/4')).status, 404);
});

test('invalid JSON -> 400, unknown route -> 404 JSON', async () => {
  const res = await fetch(base + '/tasks', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).message, 'Invalid JSON body');
  const r2 = await fetch(base + '/nothing');
  assert.equal(r2.status, 404);
  assert.equal((await r2.json()).message, 'Route not found');
});
