import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

process.env.NODE_ENV = 'test';
let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

const sendJson = (method, path, body) =>
  fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

test('GET /api/health returns ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.status, 'ok');
});

test('GET /api/bugs lists bugs and filters by status, severity, sprint, and q', async () => {
  const allRes = await fetch(`${base}/bugs`);
  assert.equal(allRes.status, 200);
  const all = await allRes.json();
  assert.equal(all.length, 6);

  const openHigh = await (await fetch(`${base}/bugs?status=open&severity=critical`)).json();
  assert.equal(openHigh.length, 1);
  assert.equal(openHigh[0].severity, 'critical');

  const search = await (await fetch(`${base}/bugs?q=LOGIN`)).json();
  assert.equal(search.length, 1);
  assert.match(search[0].title, /Login/i);

  const sprint2 = await (await fetch(`${base}/bugs?sprint=2`)).json();
  assert.equal(sprint2.length, 2);
});

test('GET /api/bugs/:id returns bug or 404 JSON', async () => {
  const ok = await fetch(`${base}/bugs/1`);
  assert.equal(ok.status, 200);
  const bug = await ok.json();
  assert.equal(bug.id, '1');

  const missing = await fetch(`${base}/bugs/9999`);
  assert.equal(missing.status, 404);
  const err = await missing.json();
  assert.match(err.message, /not found/i);
});

test('POST /api/bugs creates (201) and validates fields (400)', async () => {
  const createdRes = await sendJson('POST', '/bugs', {
    title: '  Memory leak in worker queue  ',
    severity: 'high',
    assignee: 'Usman Ali',
    sprint: 1,
  });
  assert.equal(createdRes.status, 201);
  assert.ok(createdRes.headers.get('location'));
  const created = await createdRes.json();
  assert.equal(created.title, 'Memory leak in worker queue');
  assert.equal(created.status, 'open');
  assert.equal(created.assignee, 'Usman Ali');

  const invalidRes = await sendJson('POST', '/bugs', {
    title: 'abc',
    severity: 'extreme',
    status: 'closed',
    sprint: 60,
  });
  assert.equal(invalidRes.status, 400);
  const body = await invalidRes.json();
  assert.equal(body.message, 'Validation failed');
  assert.ok(body.errors.title);
  assert.ok(body.errors.severity);
  assert.ok(body.errors.status);
  assert.ok(body.errors.sprint);
});

test('PUT replaces and PATCH updates partially; unknown id returns 404', async () => {
  const patchRes = await sendJson('PATCH', '/bugs/3', { status: 'resolved' });
  assert.equal(patchRes.status, 200);
  const patched = await patchRes.json();
  assert.equal(patched.status, 'resolved');
  assert.equal(patched.title, 'Search filter flickers during rapid typing');

  const badPatch = await sendJson('PATCH', '/bugs/3', { severity: 'invalid' });
  assert.equal(badPatch.status, 400);

  const badPut = await sendJson('PUT', '/bugs/3', { status: 'open' });
  assert.equal(badPut.status, 400);

  const goodPut = await sendJson('PUT', '/bugs/3', {
    title: 'Search filter AbortController fix',
    severity: 'medium',
    status: 'resolved',
    assignee: 'Sara Tariq',
    sprint: 1,
  });
  assert.equal(goodPut.status, 200);

  assert.equal((await sendJson('PATCH', '/bugs/9999', { status: 'resolved' })).status, 404);
  assert.equal((await sendJson('PUT', '/bugs/9999', { title: 'Valid bug title' })).status, 404);
});

test('DELETE /api/bugs/:id returns 204 then 404', async () => {
  const del1 = await fetch(`${base}/bugs/4`, { method: 'DELETE' });
  assert.equal(del1.status, 204);

  const del2 = await fetch(`${base}/bugs/4`, { method: 'DELETE' });
  assert.equal(del2.status, 404);

  const getDeleted = await fetch(`${base}/bugs/4`);
  assert.equal(getDeleted.status, 404);
});

test('Malformed JSON returns 400 and unknown API route returns 404 JSON', async () => {
  const badJson = await fetch(`${base}/bugs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{broken-json',
  });
  assert.equal(badJson.status, 400);
  assert.equal((await badJson.json()).message, 'Invalid JSON body');

  const unknownRoute = await fetch(`${base}/does-not-exist`);
  assert.equal(unknownRoute.status, 404);
  assert.equal((await unknownRoute.json()).message, 'Route not found');
});

test('CORS allows configured frontend origin and rejects disallowed origin', async () => {
  const allowed = await fetch(`${base}/health`, {
    headers: { Origin: 'http://localhost:5173' },
  });
  assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:5173');

  const blocked = await fetch(`${base}/health`, {
    headers: { Origin: 'https://evil.example.com' },
  });
  assert.equal(blocked.headers.get('access-control-allow-origin'), null);
});

test('GET /api/bugs?q=nonexistent returns empty array with 200', async () => {
  const res = await fetch(`${base}/bugs?q=definitely-no-match-xyz`);
  assert.equal(res.status, 200);
  const items = await res.json();
  assert.deepEqual(items, []);
});

test('POST /api/bugs rejects overly long assignee and description with 400', async () => {
  const res = await sendJson('POST', '/bugs', {
    title: 'Valid bug title for length test',
    assignee: 'A'.repeat(65),
    description: 'D'.repeat(505),
  });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.ok(body.errors.assignee);
  assert.ok(body.errors.description);
});

test('PATCH /api/bugs/:id updates status while preserving other fields', async () => {
  const before = await (await fetch(`${base}/bugs/1`)).json();
  const patch = await sendJson('PATCH', '/bugs/1', { status: 'resolved' });
  assert.equal(patch.status, 200);
  const after = await patch.json();
  assert.equal(after.status, 'resolved');
  assert.equal(after.severity, before.severity);
  assert.equal(after.assignee, before.assignee);
  assert.equal(after.sprint, before.sprint);
});
