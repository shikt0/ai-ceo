import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChartNoAxesCombined,
  Check,
  CheckCircle2,
  Menu,
  MessagesSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import Logo from './Logo.jsx';

const features = [
  [
    Target,
    'AI business analysis',
    'Understand your audience, competitors and opportunities with clear recommendations.',
  ],
  [
    CalendarDays,
    'Smart content calendar',
    'Plan a full month of posts, reels and campaigns in one place.',
  ],
  [PenTool, 'Content studio', 'Create on-brand captions, visuals and creative briefs.'],
  [
    CheckCircle2,
    'You stay in control',
    'Review, request changes and approve content before it goes live.',
  ],
  [
    MessagesSquare,
    'AI-powered inbox',
    'Bring customer conversations and suggested replies together.',
  ],
  [ChartNoAxesCombined, 'Performance reports', 'Understand what worked and plan your next move.'],
];

export default function Landing({ navigate }) {
  const [menu, setMenu] = useState(false);
  return (
    <div className="pub">
      <nav className="pub-nav">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
        >
          <Logo />
        </a>
        <div className={'pub-links ' + (menu ? 'show' : '')}>
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="pub-actions">
          <button className="pub-plain" onClick={() => navigate('/login')}>
            Log in
          </button>
          <button className="pub-primary" onClick={() => navigate('/signup')}>
            Get started <ArrowRight size={16} />
          </button>
          <button
            className="pub-menu"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <section className="pub-hero">
        <div className="pub-hero-copy">
          <span className="pub-pill">
            <Sparkles size={15} /> BUILT FOR BANGLADESHI BUSINESSES
          </span>
          <h1>
            Your entire marketing team.
            <br />
            <em>Powered by AI.</em>
          </h1>
          <p>
            Meet AI CEO — your virtual marketing department. From business strategy and content
            creation to customer replies and performance reports, manage it all in one workspace.
          </p>
          <div className="pub-cta">
            <button className="pub-primary big" onClick={() => navigate('/signup')}>
              Start your workspace <ArrowRight size={19} />
            </button>
            <a href="#how" className="pub-secondary">
              See how it works
            </a>
          </div>
          <div className="pub-trust">
            <ShieldCheck size={17} /> You approve. Your brand stays in your control.
          </div>
        </div>
        <div className="pub-preview">
          <div className="preview-top">
            <Logo />
            <span>
              <i /> Marketing overview
            </span>
          </div>
          <div className="preview-inner">
            <div className="preview-side">
              {[Target, CalendarDays, PenTool, MessagesSquare, ChartNoAxesCombined].map((I, i) => (
                <span key={i}>
                  <I size={18} />
                </span>
              ))}
            </div>
            <div className="preview-main">
              <small>YOUR AI MARKETING TEAM</small>
              <h3>Good morning, Shakib!</h3>
              <div className="preview-banner">
                <Sparkles size={22} />
                <div>
                  <b>Your marketing, on autopilot.</b>
                  <small>December content plan is ready.</small>
                </div>
              </div>
              <div className="preview-metrics">
                {[
                  ['Reach', '24.8K'],
                  ['Engagement', '5.8%'],
                  ['Followers', '386'],
                ].map(([n, v]) => (
                  <div key={n}>
                    <small>{n}</small>
                    <b>{v}</b>
                  </div>
                ))}
              </div>
              <div className="preview-graph">
                <b>Audience growth</b>
                <svg viewBox="0 0 360 90" preserveAspectRatio="none">
                  <path
                    d="M0 80 L60 66 L120 70 L180 36 L240 48 L300 18 L360 6 V90 H0Z"
                    fill="#e7e2ff"
                  />
                  <path
                    d="M0 80 L60 66 L120 70 L180 36 L240 48 L300 18 L360 6"
                    stroke="#6957dc"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="preview-posts">
                <div>
                  Winter launch <span>Approve</span>
                </div>
                <div>
                  Weekend offer <span>Scheduled</span>
                </div>
              </div>
            </div>
          </div>
          <div className="preview-float">
            <CheckCircle2 size={24} />
            <div>
              <b>Content plan ready</b>
              <small>Ready for your approval</small>
            </div>
          </div>
        </div>
      </section>
      <div className="pub-strip">
        <span>DESIGNED FOR</span>
        <b>Online shops</b>
        <b>Restaurants</b>
        <b>Local services</b>
        <b>Growing brands</b>
      </div>
      <section id="features" className="pub-section">
        <div className="pub-center">
          <span className="pub-kicker">ONE WORKSPACE, EVERY MARKETING TASK</span>
          <h2>Everything you need to grow.</h2>
          <p>AI and a creative team, working together for your business.</p>
        </div>
        <div className="pub-feature-grid">
          {features.map(([I, t, p]) => (
            <article key={t}>
              <div className="pub-feature-icon">
                <I size={24} />
              </div>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="how" className="pub-section pub-how">
        <div className="pub-center">
          <span className="pub-kicker">SIMPLE BY DESIGN</span>
          <h2>From connection to growth.</h2>
        </div>
        <div className="pub-steps">
          {[
            ['01', 'Connect your business', 'Add your brand details and social pages.'],
            [
              '02',
              'Review your AI strategy',
              'Get a content plan and approve what fits your brand.',
            ],
            ['03', 'Manage and grow', 'Track content, customer replies and monthly results.'],
          ].map(([n, t, p]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="pricing" className="pub-section">
        <div className="pub-center">
          <span className="pub-kicker">FLEXIBLE PLANS</span>
          <h2>A marketing team for every budget.</h2>
          <p>Proposed pricing per page, per month.</p>
        </div>
        <div className="pub-prices">
          {[
            ['Starter', '1,500', ['20 image posts', 'AI captions', 'Scheduling & reports']],
            [
              'Growth',
              '3,500',
              ['20 image posts + 10 videos', 'Business analysis', 'AI customer replies'],
            ],
            [
              'Pro',
              '7,000+',
              ['Everything in Growth', 'More video content', 'Dedicated account manager'],
            ],
          ].map(([n, p, items]) => (
            <article key={n} className={n === 'Growth' ? 'popular' : ''}>
              {n === 'Growth' && <span className="pub-popular">POPULAR</span>}
              <h3>{n}</h3>
              <div className="pub-price">
                ৳{p}
                <small>/ month</small>
              </div>
              {items.map((x) => (
                <p key={x}>
                  <Check size={17} />
                  {x}
                </p>
              ))}
              <button
                className={n === 'Growth' ? 'pub-primary' : 'pub-secondary'}
                onClick={() => navigate('/signup')}
              >
                Get started <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="pub-last">
        <Sparkles size={30} />
        <h2>Ready to put your marketing to work?</h2>
        <p>Start with the AI CEO demo workspace today.</p>
        <button className="pub-primary" onClick={() => navigate('/signup')}>
          Create your account <ArrowRight size={17} />
        </button>
      </section>
      <footer className="pub-footer">
        <Logo />
        <p>AI CEO · Made for businesses in Bangladesh.</p>
        <span>Product demo · No live marketing integrations</span>
      </footer>
    </div>
  );
}
