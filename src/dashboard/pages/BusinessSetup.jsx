import React from 'react';
import { AlertCircle, Facebook, Instagram } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';

export default function BusinessSetup({ biz, setBiz, toast }) {
  return (
    <div className="two">
      <Card>
        <h2>Business profile</h2>
        <p className="muted">Your brand information powers the AI workspace.</p>
        <div className="fields">
          {[
            ['Business name', 'name'],
            ['Industry', 'industry'],
            ['Target audience', 'audience'],
            ['Content language', 'language'],
            ['Business description', 'description'],
          ].map(([l, k]) => (
            <label key={k}>
              {l}
              {k === 'description' ? (
                <textarea
                  value={biz[k]}
                  onChange={(e) => setBiz({ ...biz, [k]: e.target.value })}
                />
              ) : (
                <input value={biz[k]} onChange={(e) => setBiz({ ...biz, [k]: e.target.value })} />
              )}
            </label>
          ))}
        </div>
        <Btn primary onClick={() => toast('Business profile saved')}>
          Save profile
        </Btn>
      </Card>
      <Card>
        <h2>Connected channels</h2>
        <p className="muted">Simulated social account connections.</p>
        {[
          ['Facebook', 'facebook', Facebook],
          ['Instagram', 'instagram', Instagram],
        ].map(([l, k, I]) => (
          <div className="connection" key={k}>
            <span className="metricicon">
              <I size={23} />
            </span>
            <div>
              <b>{l}</b>
              <p className="muted small">{biz[k] ? 'Demo account linked' : 'Not connected'}</p>
            </div>
            <Btn
              onClick={() => {
                setBiz({ ...biz, [k]: !biz[k] });
                toast(l + ' demo connection updated');
              }}
            >
              {biz[k] ? 'Disconnect' : 'Connect'}
            </Btn>
          </div>
        ))}
        <div className="info">
          <AlertCircle size={17} /> No actual Meta account is connected.
        </div>
      </Card>
    </div>
  );
}
