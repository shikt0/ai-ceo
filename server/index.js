import express from 'express';
import mongoose from 'mongoose';
import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
try{process.loadEnvFile(path.join(root,'../.env'))}catch(e){if(e.code!=='ENOENT')throw e}
const app=express(),port=Number(process.env.PORT||5180),googleId=process.env.GOOGLE_CLIENT_ID||'';
const mongo=process.env.MONGODB_URI;
if(process.env.NODE_ENV==='production'&&!mongo)throw Error('MONGODB_URI required in production');
const dir=path.join(root,'data'),file=path.join(dir,'auth.json');
let db={users:[],sessions:[]};
const User=mongoose.model('User',new mongoose.Schema({id:{type:String,unique:true},name:String,email:{type:String,unique:true},password:String,googleSub:String,role:String},{versionKey:false}));
const Session=mongoose.model('Session',new mongoose.Schema({hash:{type:String,unique:true},userId:String,expires:Number},{versionKey:false}));
if(mongo){await mongoose.connect(mongo)}else{fs.mkdirSync(dir,{recursive:true});if(fs.existsSync(file))db=JSON.parse(fs.readFileSync(file,'utf8'))}
const save=()=>{if(!mongo){fs.writeFileSync(file+'.tmp',JSON.stringify(db,null,2));fs.renameSync(file+'.tmp',file)}};
const lookup=async(email)=>mongo?User.findOne({email}).lean():db.users.find(u=>u.email===email);
const byId=async(id)=>mongo?User.findOne({id}).lean():db.users.find(u=>u.id===id);
const addUser=async(u)=>{if(mongo)await User.create(u);else{if(db.users.some(x=>x.email===u.email))throw Error('duplicate');db.users.push(u);save()}};
const hash=x=>createHash('sha256').update(x).digest('hex');
const passwordHash=p=>{const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(p,salt,64).toString('hex')};
const verify=(p,h)=>{if(!h)return false;const [salt,key]=h.split(':');return timingSafeEqual(Buffer.from(key,'hex'),scryptSync(p,salt,64))};
const publicUser=u=>({id:u.id,name:u.name,email:u.email,role:u.role});
const cookieName='aiceo_session';
function cookie(req){return (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1)||''}
const cookieOpts={httpOnly:true,sameSite:'lax',secure:process.env.COOKIE_SECURE==='true'||process.env.NODE_ENV==='production',path:'/'};
async function session(req,res,u){const token=randomBytes(32).toString('hex'),s={hash:hash(token),userId:u.id,expires:Date.now()+7*86400000};if(mongo)await Session.create(s);else{db.sessions=db.sessions.filter(x=>x.expires>Date.now());db.sessions.push(s);save()}res.cookie(cookieName,token,{...cookieOpts,maxAge:7*86400000});res.json({user:publicUser(u)})}
async function auth(req,res,next){try{const token=cookie(req);if(!token)return res.status(401).json({error:'Sign in required'});const h=hash(token),s=mongo?await Session.findOne({hash:h}).lean():db.sessions.find(x=>x.hash===h);if(!s||s.expires<=Date.now())return res.status(401).json({error:'Session expired'});const u=await byId(s.userId);if(!u)return res.status(401).json({error:'Sign in required'});req.user=u;next()}catch(e){next(e)}}
const owner=(req,res,next)=>req.user.role==='owner'?next():res.status(403).json({error:'Owner access required'});
app.use(express.json({limit:'16kb'}));
app.use((req,res,next)=>{res.set('Cache-Control','no-store');if(['POST','PUT','PATCH','DELETE'].includes(req.method)){const origin=req.get('origin');if(origin&&!['http://127.0.0.1:5178','http://localhost:5178','http://127.0.0.1:5180',process.env.APP_ORIGIN,process.env.RENDER_EXTERNAL_URL].includes(origin))return res.status(403).json({error:'Origin not allowed'});if(!req.is('application/json'))return res.status(415).json({error:'JSON required'})}next()});
const attempts=new Map();
const throttle=(req,res,next)=>{const k=req.ip,now=Date.now();let a=attempts.get(k);if(!a||a.until<now)a={n:0,until:now+600000};a.n++;attempts.set(k,a);if(a.n>30)return res.status(429).json({error:'Too many attempts. Try again later.'});next()};
const wrap=f=>(req,res,next)=>Promise.resolve(f(req,res,next)).catch(next);
app.get('/api/health',(_,res)=>res.json({status:'ok',database:mongo?'mongodb':'local-demo-file'}));
app.get('/api/auth/config',(_,res)=>res.json({googleClientId:googleId}));
app.post('/api/auth/signup',throttle,wrap(async(req,res)=>{const {name,email,password}=req.body;const e=typeof email==='string'?email.trim().toLowerCase():'';if(typeof name!=='string'||!name.trim()||name.length>80||!/^\S+@\S+\.\S+$/.test(e)||e.length>254||typeof password!=='string'||password.length<8||password.length>128)return res.status(400).json({error:'Enter a name, valid email and password of 8–128 characters.'});if(await lookup(e))return res.status(409).json({error:'Account already exists. Please sign in.'});const u={id:randomBytes(16).toString('hex'),name:name.trim(),email:e,password:passwordHash(password),role:'owner'};await addUser(u);await session(req,res,u)}));
app.post('/api/auth/login',throttle,wrap(async(req,res)=>{const {email,password}=req.body;if(typeof email!=='string'||typeof password!=='string'||password.length>128)return res.status(400).json({error:'Invalid credentials'});const u=await lookup(email.trim().toLowerCase());if(!u||!verify(password,u.password))return res.status(401).json({error:'Incorrect email or password'});await session(req,res,u)}));
app.post('/api/auth/google',throttle,wrap(async(req,res)=>{if(!googleId)return res.status(503).json({error:'Google sign-in is not configured'});if(typeof req.body.credential!=='string'||req.body.credential.length>12000)return res.status(400).json({error:'Invalid credential'});const {OAuth2Client}=await import('google-auth-library');let p;try{const ticket=await new OAuth2Client(googleId).verifyIdToken({idToken:req.body.credential,audience:googleId});p=ticket.getPayload()}catch{return res.status(401).json({error:'Google credential verification failed'})}if(!p?.email_verified||!p.sub||!p.email)return res.status(401).json({error:'Verified Google email required'});const e=p.email.toLowerCase();let u=await lookup(e);if(u&&u.googleSub!==p.sub)return res.status(409).json({error:'This email already has a different sign-in method. Use your password.'});if(!u){u={id:randomBytes(16).toString('hex'),name:p.name||e.split('@')[0],email:e,googleSub:p.sub,role:'owner'};await addUser(u)}await session(req,res,u)}));
app.get('/api/auth/me',auth,(req,res)=>res.json({user:publicUser(req.user)}));
app.post('/api/auth/logout',wrap(async(req,res)=>{const h=hash(cookie(req));if(mongo)await Session.deleteOne({hash:h});else{db.sessions=db.sessions.filter(s=>s.hash!==h);save()}res.clearCookie(cookieName,cookieOpts);res.json({ok:true})}));
app.get('/api/workspace',auth,owner,(req,res)=>res.json({owner:publicUser(req.user),permissions:['workspace:read','workspace:write']}));
app.use((err,req,res,next)=>{console.error(err.message);res.status(err.code===11000||err.message==='duplicate'?409:500).json({error:'Request could not be completed'})});
if(process.env.NODE_ENV==='production'){const dist=path.join(root,'../dist');app.use(express.static(dist));app.get('*',(req,res)=>{if(req.path.startsWith('/api/'))return res.status(404).json({error:'Not found'});res.sendFile(path.join(dist,'index.html'))})}
app.listen(port,process.env.NODE_ENV==='production'?'0.0.0.0':'127.0.0.1',()=>console.log('AI CEO auth API http://127.0.0.1:'+port+' ('+(mongo?'MongoDB':'local demo file')+')'));
