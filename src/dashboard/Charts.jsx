import React from 'react';
import { ChevronDown, Eye, Heart, MessagesSquare, TrendingUp, Users } from 'lucide-react';
import { Card } from './ui.jsx';

export function Metrics() {
  return (
    <div className="metrics">
      {[
        ['Total reach', '24.8K', '+12.4%', Eye],
        ['Engagement rate', '5.8%', '+1.2%', Heart],
        ['New followers', '386', '+8.3%', Users],
        ['Messages received', '142', '+18.1%', MessagesSquare],
      ].map(([l, v, c, I]) => (
        <Card key={l}>
          <div className="row spread">
            <span className="muted small">{l}</span>
            <span className="metricicon">
              <I size={18} />
            </span>
          </div>
          <div className="metricvalue">{v}</div>
          <div className="small muted">
            <span className="up">
              <TrendingUp size={14} />
              {c}
            </span>{' '}
            vs last month
          </div>
        </Card>
      ))}
    </div>
  );
}

export function Graph() {
  return (
    <Card cls="graph">
      <div className="row spread">
        <div>
          <h3>Audience growth</h3>
          <p className="muted small">Reach & engagement · last 7 days</p>
        </div>
        <span className="chip">
          This week <ChevronDown size={13} />
        </span>
      </div>
      <div className="plot">
        <div className="yaxis">
          <span>8K</span>
          <span>6K</span>
          <span>4K</span>
          <span>2K</span>
          <span>0</span>
        </div>
        <div className="chartarea">
          <svg viewBox="0 0 600 180" preserveAspectRatio="none">
            <defs>
              <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#6557dd" stopOpacity=".22" />
                <stop offset="1" stopColor="#6557dd" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 45, 90, 135, 179].map((y) => (
              <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#e8eaf1" strokeDasharray="4 5" />
            ))}
            <path
              d="M0 142 Q40 130 100 120 T200 95 T300 110 T400 54 T500 70 T600 20 L600 180 L0 180Z"
              fill="url(#grad)"
            />
            <path
              d="M0 142 Q40 130 100 120 T200 95 T300 110 T400 54 T500 70 T600 20"
              stroke="#6557dd"
              strokeWidth="3"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 158 Q50 155 100 145 T200 137 T300 145 T400 112 T500 122 T600 90"
              stroke="#28a98d"
              strokeWidth="2"
              fill="none"
              strokeDasharray="6 4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="xaxis">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="legend">
        <span>
          <i />
          Reach
        </span>
        <span>
          <i />
          Engagement
        </span>
      </div>
    </Card>
  );
}
