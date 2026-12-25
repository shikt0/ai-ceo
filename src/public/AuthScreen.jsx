import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Eye, EyeOff, Sparkles } from 'lucide-react';
import Logo from './Logo.jsx';
import api from '../api.js';

export default function AuthScreen({ mode, navigate, onUser }) {
  const signup = mode === '/signup';
  const [name, setName] = useState(''),
    [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [show, setShow] = useState(false),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [googleId, setGoogleId] = useState('');
  const googleRef = useRef(null);
  useEffect(() => {
    setError('');
    api('auth/config')
      .then((x) => setGoogleId(x.googleClientId))
      .catch(() => {});
  }, [mode]);
  useEffect(() => {
    if (!googleId) return;
    let active = true;
    function init() {
      if (!active || !googleRef.current || !window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: googleId,
        callback: async (r) => {
          try {
            setError('');
            const result = await api('auth/google', { credential: r.credential });
            onUser(result.user);
          } catch (e) {
            setError(e.message);
          }
        },
      });
      window.google.accounts.id.renderButton(googleRef.current, {
        theme: 'outline',
        size: 'large',
        width: 300,
        text: signup ? 'signup_with' : 'signin_with',
      });
    }
    let s = document.querySelector('script[data-google-gis]');
    if (window.google?.accounts?.id) init();
    else {
      if (!s) {
        s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.dataset.googleGis = '1';
        document.head.append(s);
      }
      s.addEventListener('load', init);
    }
    return () => {
      active = false;
      s?.removeEventListener('load', init);
    };
  }, [googleId, signup]);
  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      let r = await api(
        signup ? 'auth/signup' : 'auth/login',
        signup ? { name, email, password } : { email, password },
      );
      onUser(r.user);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-layout">
      <div className="auth-brand-panel">
        <button className="pub-plain" onClick={() => navigate('/')}>
          <Logo />
        </button>
        <div>
          <span className="pub-pill">
            <Sparkles size={15} /> YOUR AI MARKETING TEAM
          </span>
          <h1>
            Grow your business.
            <br />
            Make every post count.
          </h1>
          <p>Strategy, content, approvals and conversations. All in one workspace.</p>
          <div className="auth-perks">
            {[
              'Plan your marketing with confidence',
              'Keep control of your brand',
              'Spend more time running your business',
            ].map((x) => (
              <span key={x}>
                <CheckCircle2 size={20} />
                {x}
              </span>
            ))}
          </div>
        </div>
        <small>AI CEO · Made for Bangladesh</small>
      </div>
      <main className="auth-main">
        <button className="pub-plain back" onClick={() => navigate('/')}>
          ← Back to home
        </button>
        <div className="auth-form">
          <h1>{signup ? 'Create your account' : 'Welcome back'}</h1>
          <p>
            {signup
              ? 'Start building your AI marketing workspace.'
              : 'Sign in to your marketing workspace.'}
          </p>
          {googleId ? (
            <div className="google-container" ref={googleRef} />
          ) : (
            <>
              <button
                className="google-disabled"
                type="button"
                onClick={() =>
                  setError('Google sign-in requires a configured Google OAuth client ID.')
                }
              >
                <b className="google-g">G</b>{' '}
                {signup ? 'Sign up with Google' : 'Sign in with Google'}
              </button>
              <small className="google-note">
                Google sign-in is not configured in this local demo.
              </small>
            </>
          )}
          <div className="auth-or">
            <span />
            or continue with email
            <span />
          </div>
          <form onSubmit={submit}>
            {signup && (
              <label>
                Full name
                <input
                  required
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Shakib Ahmed"
                  autoComplete="name"
                />
              </label>
            )}
            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
            <label>
              Password
              <div className="passfield">
                <input
                  required
                  minLength={signup ? 8 : 1}
                  maxLength={128}
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={signup ? 'At least 8 characters' : 'Enter your password'}
                  autoComplete={signup ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  aria-label="Toggle password visibility"
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            {error && (
              <p role="alert" className="auth-error">
                {error}
              </p>
            )}
            <button className="pub-primary big" disabled={busy} type="submit">
              {busy ? 'Please wait...' : signup ? 'Create account' : 'Sign in'}
              <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {signup ? 'Already have an account?' : 'New to AI CEO?'}{' '}
            <button className="pub-plain" onClick={() => navigate(signup ? '/login' : '/signup')}>
              {signup ? 'Sign in' : 'Create account'}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
