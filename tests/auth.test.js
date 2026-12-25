import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';

import { createApp } from '../server/app.js';
import { openStore } from '../server/store.js';

async function setup(t) {
  const dir = await mkdtemp(join(tmpdir(), 'ai-ceo-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const store = await openStore(null, dir);
  const server = createApp({ store }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port + '/api/';
  return async function request(path, { cookie, body } = {}) {
    const headers = {};
    if (cookie) headers.cookie = cookie;
    if (body) headers['Content-Type'] = 'application/json';
    const response = await fetch(base + path, {
      method: body ? 'POST' : 'GET',
      headers,
      body: JSON.stringify(body),
    });
    return {
      status: response.status,
      data: await response.json(),
      cookie: response.headers.get('set-cookie')?.split(';')[0],
    };
  };
}

function newAccount() {
  return { name: 'Demo Owner', email: 'demo@example.test', password: randomUUID() };
}

test('local startup works without MongoDB or Google credentials', async (t) => {
  const request = await setup(t);
  assert.deepEqual((await request('health')).data, { status: 'ok', database: 'local-demo-file' });
  assert.deepEqual((await request('auth/config')).data, { googleClientId: '' });
});

test('the workspace requires a session', async (t) => {
  const request = await setup(t);
  assert.equal((await request('workspace')).status, 401);
  assert.equal((await request('auth/me')).status, 401);
});

test('signup grants the owner access and logout ends the session', async (t) => {
  const request = await setup(t);
  const account = newAccount();
  const { status, data, cookie } = await request('auth/signup', { body: account });
  assert.equal(status, 200);
  assert.ok(cookie);
  assert.deepEqual(data.user, {
    id: data.user.id,
    name: account.name,
    email: account.email,
    role: 'owner',
  });
  assert.ok(data.user.id);
  const workspace = await request('workspace', { cookie });
  assert.equal(workspace.status, 200);
  assert.deepEqual(workspace.data.owner, data.user);
  assert.equal((await request('auth/logout', { cookie, body: {} })).status, 200);
  assert.equal((await request('workspace', { cookie })).status, 401);
});

test('an existing owner can sign in again with the same account', async (t) => {
  const request = await setup(t);
  const account = newAccount();
  const signup = await request('auth/signup', { body: account });
  await request('auth/logout', { cookie: signup.cookie, body: {} });
  const login = await request('auth/login', {
    body: { email: account.email.toUpperCase(), password: account.password },
  });
  assert.equal(login.status, 200);
  const current = await request('auth/me', { cookie: login.cookie });
  assert.equal(current.status, 200);
  assert.deepEqual(current.data.user, signup.data.user);
});

test('signup rejects an incomplete profile and a duplicate account', async (t) => {
  const request = await setup(t);
  const body = newAccount();
  assert.equal((await request('auth/signup', { body: { ...body, name: '' } })).status, 400);
  assert.equal((await request('auth/signup', { body })).status, 200);
  assert.equal((await request('auth/signup', { body })).status, 409);
});
