import mongoose from 'mongoose';
import fs from 'node:fs';
import path from 'node:path';

const User = mongoose.model(
  'User',
  new mongoose.Schema(
    {
      id: { type: String, unique: true },
      name: String,
      email: { type: String, unique: true },
      password: String,
      googleSub: String,
      role: String,
    },
    { versionKey: false },
  ),
);
const Session = mongoose.model(
  'Session',
  new mongoose.Schema(
    { hash: { type: String, unique: true }, userId: String, expires: Number },
    { versionKey: false },
  ),
);

// Both stores use the same records. The JSON file is for local development only.
export async function openStore(mongo, dir) {
  const file = path.join(dir, 'auth.json');
  let db = { users: [], sessions: [] };
  if (mongo) {
    await mongoose.connect(mongo);
  } else {
    fs.mkdirSync(dir, { recursive: true });
    if (fs.existsSync(file)) db = JSON.parse(fs.readFileSync(file, 'utf8'));
  }
  const save = () => {
    if (!mongo) {
      fs.writeFileSync(file + '.tmp', JSON.stringify(db, null, 2));
      fs.renameSync(file + '.tmp', file);
    }
  };
  const lookup = async (email) =>
    mongo ? User.findOne({ email }).lean() : db.users.find((u) => u.email === email);
  const byId = async (id) =>
    mongo ? User.findOne({ id }).lean() : db.users.find((u) => u.id === id);
  const addUser = async (u) => {
    if (mongo) await User.create(u);
    else {
      if (db.users.some((x) => x.email === u.email)) throw Error('duplicate');
      db.users.push(u);
      save();
    }
  };
  async function saveSession(s) {
    if (mongo) await Session.create(s);
    else {
      db.sessions = db.sessions.filter((x) => x.expires > Date.now());
      db.sessions.push(s);
      save();
    }
  }
  async function findSession(hash) {
    return mongo ? Session.findOne({ hash }).lean() : db.sessions.find((x) => x.hash === hash);
  }
  async function removeSession(hash) {
    if (mongo) await Session.deleteOne({ hash });
    else {
      db.sessions = db.sessions.filter((s) => s.hash !== hash);
      save();
    }
  }
  return {
    database: mongo ? 'mongodb' : 'local-demo-file',
    lookup,
    byId,
    addUser,
    saveSession,
    findSession,
    removeSession,
  };
}
