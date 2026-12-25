import React, { useState, useEffect } from 'react';
import api from './api.js';
import Dashboard from './dashboard/Dashboard.jsx';
import AuthScreen from './public/AuthScreen.jsx';
import Landing from './public/Landing.jsx';
import Logo from './public/Logo.jsx';

export default function App() {
  const [route, setRoute] = useState(location.pathname),
    [user, setUser] = useState(null),
    [loading, setLoading] = useState(true),
    [err, setErr] = useState('');
  function navigate(path, replace = false) {
    history[replace ? 'replaceState' : 'pushState']({}, '', path);
    setRoute(path);
    window.scrollTo(0, 0);
  }
  useEffect(() => {
    const pop = () => setRoute(location.pathname);
    window.addEventListener('popstate', pop);
    api('auth/me')
      .then(async (r) => {
        await api('workspace');
        setUser(r.user);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
    return () => window.removeEventListener('popstate', pop);
  }, []);
  useEffect(() => {
    if (loading) return;
    if (route === '/dashboard' && !user) navigate('/login', true);
    else if (user && ['/login', '/signup'].includes(route)) navigate('/dashboard', true);
  }, [route, user, loading]);
  async function logged(u) {
    try {
      await api('workspace');
      setUser(u);
      navigate('/dashboard', true);
    } catch (e) {
      setErr(e.message);
    }
  }
  async function logout() {
    try {
      await api('auth/logout', {});
      setUser(null);
      navigate('/', true);
    } catch (e) {
      setErr(e.message);
    }
  }
  if (route === '/dashboard') {
    if (loading)
      return (
        <div className="auth-loading">
          <Logo />
          <p>Checking your session...</p>
        </div>
      );
    if (!user) return null;
    return (
      <>
        <Dashboard key={user.id} user={user} onLogout={logout} />
        {err && (
          <div role="alert" className="auth-global-error">
            {err}
          </div>
        )}
      </>
    );
  }
  if (['/login', '/signup'].includes(route))
    return <AuthScreen key={route} mode={route} navigate={navigate} onUser={logged} />;
  return <Landing navigate={(p) => navigate(p === '/signup' && user ? '/dashboard' : p)} />;
}
