import express from 'express';
import { registerAuth } from './auth.js';

export function createApp({ store, googleId = '', secure = false, origins = [] }) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      const origin = req.get('origin');
      if (
        origin &&
        ![
          'http://127.0.0.1:5178',
          'http://localhost:5178',
          'http://127.0.0.1:5180',
          ...origins,
        ].includes(origin)
      )
        return res.status(403).json({ error: 'Origin not allowed' });
      if (!req.is('application/json')) return res.status(415).json({ error: 'JSON required' });
    }
    next();
  });
  app.get('/api/health', (_, res) => res.json({ status: 'ok', database: store.database }));
  registerAuth(app, { store, googleId, secure });
  app.use((err, req, res, next) => {
    console.error(err.message);
    res
      .status(err.code === 11000 || err.message === 'duplicate' ? 409 : 500)
      .json({ error: 'Request could not be completed' });
  });
  return app;
}
