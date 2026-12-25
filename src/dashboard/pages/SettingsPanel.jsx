import React from 'react';
import { Card, Btn } from '../ui.jsx';
import { initialPosts, initialTasks } from '../demoData.js';

export default function SettingsPanel({ go, setPosts, setTasks, setSent, toast }) {
  return (
    <Card>
      <h2>Demo workspace settings</h2>
      <p className="muted">Your changes are stored in this browser.</p>
      <div className="connection">
        <div>
          <b>Reset sample content</b>
          <p className="muted small">Restore sample posts, tasks and conversations.</p>
        </div>
        <Btn
          onClick={() => {
            if (confirm('Reset demo content?')) {
              setPosts(initialPosts);
              setTasks(initialTasks);
              setSent({});
              toast('Demo content reset');
            }
          }}
        >
          Reset demo
        </Btn>
      </div>
      <Btn onClick={() => go('Business setup')}>Manage business profile</Btn>
    </Card>
  );
}
