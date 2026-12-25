import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Film,
  Image,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Card, Btn } from '../ui.jsx';
import { Graph, Metrics } from '../Charts.jsx';
import PostCard from '../PostCard.jsx';

export default function Overview({ go, pending, edit, change, posts }) {
  return (
    <>
      <div className="hero">
        <div className="hero-copy">
          <span className="hero-pill">
            <Sparkles size={15} /> AI MARKETING INSIGHTS
          </span>
          <h2>Your marketing, on autopilot.</h2>
          <p>
            Your AI team has prepared your December content strategy. Review your plan and stay one
            step ahead.
          </p>
          <button onClick={() => go('Content calendar')}>
            View content plan <ArrowRight size={17} />
          </button>
        </div>
        <div className="hero-visual">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="hero-icon">
            <Sparkles size={54} />
          </div>
          <div className="float f1">
            <TrendingUp size={20} />{' '}
            <div>
              <b>+24% growth</b>
              <small>Monthly reach</small>
            </div>
          </div>
          <div className="float f2">
            <CheckCircle2 size={20} />
            <div>
              <b>Plan ready</b>
              <small>December 2026</small>
            </div>
          </div>
        </div>
      </div>
      <Metrics />
      <div className="dashgrid">
        <Graph />
        <Card>
          <div className="row spread">
            <h3>Action required</h3>
            <span className="count">{pending.length}</span>
          </div>
          <p className="muted small">Content waiting for your approval</p>
          {pending.length ? (
            pending.slice(0, 3).map((p) => (
              <div className="actionitem" key={p.id}>
                <span className={'thumb ' + p.theme}>
                  {p.type === 'Reel' ? <Film size={20} /> : <Image size={20} />}
                </span>
                <div>
                  <b>{p.title}</b>
                  <p className="muted small">
                    {p.platform} · {p.date}
                  </p>
                </div>
                <button className="iconbtn" onClick={() => edit(p)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            ))
          ) : (
            <p className="empty">All caught up!</p>
          )}
          <Btn onClick={() => go('Approvals')}>
            Review all content <ArrowRight size={15} />
          </Btn>
        </Card>
      </div>
      <div className="row spread sectionheading">
        <h2>Upcoming content</h2>
        <button className="textbtn" onClick={() => go('Content calendar')}>
          View calendar <ArrowRight size={16} />
        </button>
      </div>
      <div className="postgrid">
        {posts.slice(0, 3).map((p) => (
          <PostCard edit={edit} change={change} key={p.id} post={p} />
        ))}
      </div>
    </>
  );
}
