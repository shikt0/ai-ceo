import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

const hash = (x) => createHash('sha256').update(x).digest('hex');
const passwordHash = (p) => {
  const salt = randomBytes(16).toString('hex');
  return salt + ':' + scryptSync(p, salt, 64).toString('hex');
};
const verify = (p, h) => {
  if (!h) return false;
  const [salt, key] = h.split(':');
  return timingSafeEqual(Buffer.from(key, 'hex'), scryptSync(p, salt, 64));
};
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });
const cookieName = 'aiceo_session';
function cookie(req) {
  return (
    (req.headers.cookie || '')
      .split(';')
      .map((x) => x.trim())
      .find((x) => x.startsWith(cookieName + '='))
      ?.slice(cookieName.length + 1) || ''
  );
}

const owner = (req, res, next) =>
  req.user.role === 'owner' ? next() : res.status(403).json({ error: 'Owner access required' });
export function registerAuth(app, { store, googleId, secure }) {
  const { lookup, addUser } = store;
  const cookieOpts = { httpOnly: true, sameSite: 'lax', secure, path: '/' };
  async function session(req, res, u) {
    const token = randomBytes(32).toString('hex'),
      s = { hash: hash(token), userId: u.id, expires: Date.now() + 7 * 86400000 };
    await store.saveSession(s);
    res.cookie(cookieName, token, { ...cookieOpts, maxAge: 7 * 86400000 });
    res.json({ user: publicUser(u) });
  }

  async function auth(req, res, next) {
    try {
      const token = cookie(req);
      if (!token) return res.status(401).json({ error: 'Sign in required' });
      const h = hash(token),
        s = await store.findSession(h);
      if (!s || s.expires <= Date.now()) return res.status(401).json({ error: 'Session expired' });
      const u = await store.byId(s.userId);
      if (!u) return res.status(401).json({ error: 'Sign in required' });
      req.user = u;
      next();
    } catch (e) {
      next(e);
    }
  }

  const attempts = new Map();
  const throttle = (req, res, next) => {
    const k = req.ip,
      now = Date.now();
    let a = attempts.get(k);
    if (!a || a.until < now) a = { n: 0, until: now + 600000 };
    a.n++;
    attempts.set(k, a);
    if (a.n > 30) return res.status(429).json({ error: 'Too many attempts. Try again later.' });
    next();
  };
  const wrap = (f) => (req, res, next) => Promise.resolve(f(req, res, next)).catch(next);

  app.get('/api/auth/config', (_, res) => res.json({ googleClientId: googleId }));
  app.post(
    '/api/auth/signup',
    throttle,
    wrap(async (req, res) => {
      const { name, email, password } = req.body;
      const e = typeof email === 'string' ? email.trim().toLowerCase() : '';
      if (
        typeof name !== 'string' ||
        !name.trim() ||
        name.length > 80 ||
        !/^\S+@\S+\.\S+$/.test(e) ||
        e.length > 254 ||
        typeof password !== 'string' ||
        password.length < 8 ||
        password.length > 128
      )
        return res
          .status(400)
          .json({ error: 'Enter a name, valid email and password of 8–128 characters.' });
      if (await lookup(e))
        return res.status(409).json({ error: 'Account already exists. Please sign in.' });
      const u = {
        id: randomBytes(16).toString('hex'),
        name: name.trim(),
        email: e,
        password: passwordHash(password),
        role: 'owner',
      };
      await addUser(u);
      await session(req, res, u);
    }),
  );
  app.post(
    '/api/auth/login',
    throttle,
    wrap(async (req, res) => {
      const { email, password } = req.body;
      if (typeof email !== 'string' || typeof password !== 'string' || password.length > 128)
        return res.status(400).json({ error: 'Invalid credentials' });
      const u = await lookup(email.trim().toLowerCase());
      if (!u || !verify(password, u.password))
        return res.status(401).json({ error: 'Incorrect email or password' });
      await session(req, res, u);
    }),
  );
  app.post(
    '/api/auth/google',
    throttle,
    wrap(async (req, res) => {
      if (!googleId) return res.status(503).json({ error: 'Google sign-in is not configured' });
      if (typeof req.body.credential !== 'string' || req.body.credential.length > 12000)
        return res.status(400).json({ error: 'Invalid credential' });
      const { OAuth2Client } = await import('google-auth-library');
      let p;
      try {
        const ticket = await new OAuth2Client(googleId).verifyIdToken({
          idToken: req.body.credential,
          audience: googleId,
        });
        p = ticket.getPayload();
      } catch {
        return res.status(401).json({ error: 'Google credential verification failed' });
      }
      if (!p?.email_verified || !p.sub || !p.email)
        return res.status(401).json({ error: 'Verified Google email required' });
      const e = p.email.toLowerCase();
      let u = await lookup(e);
      if (u && u.googleSub !== p.sub)
        return res
          .status(409)
          .json({ error: 'This email already has a different sign-in method. Use your password.' });
      if (!u) {
        u = {
          id: randomBytes(16).toString('hex'),
          name: p.name || e.split('@')[0],
          email: e,
          googleSub: p.sub,
          role: 'owner',
        };
        await addUser(u);
      }
      await session(req, res, u);
    }),
  );
  app.get('/api/auth/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));
  app.post(
    '/api/auth/logout',
    wrap(async (req, res) => {
      const h = hash(cookie(req));
      await store.removeSession(h);
      res.clearCookie(cookieName, cookieOpts);
      res.json({ ok: true });
    }),
  );
  app.get('/api/workspace', auth, owner, (req, res) =>
    res.json({ owner: publicUser(req.user), permissions: ['workspace:read', 'workspace:write'] }),
  );
}
