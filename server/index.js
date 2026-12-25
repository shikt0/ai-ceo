import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';
import { createApp } from './app.js';
import { openStore } from './store.js';

const root = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile(path.join(root, '../.env'));
} catch (e) {
  if (e.code !== 'ENOENT') throw e;
}

const port = Number(process.env.PORT || 5180);
const production = process.env.NODE_ENV === 'production';
const mongo = process.env.MONGODB_URI;
if (production && !mongo) throw Error('MONGODB_URI required in production');
const store = await openStore(mongo, path.join(root, 'data'));
const app = createApp({
  store,
  googleId: process.env.GOOGLE_CLIENT_ID || '',
  secure: production || process.env.COOKIE_SECURE === 'true',
  origins: [process.env.APP_ORIGIN, process.env.RENDER_EXTERNAL_URL].filter(Boolean),
});
if (production) {
  const dist = path.join(root, '../dist');
  app.use(express.static(dist));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
    res.sendFile(path.join(dist, 'index.html'));
  });
}
app.listen(port, production ? '0.0.0.0' : '127.0.0.1', () =>
  console.log(
    'AI CEO auth API http://127.0.0.1:' +
      port +
      ' (' +
      (mongo ? 'MongoDB' : 'local demo file') +
      ')',
  ),
);
