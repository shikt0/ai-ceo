import React from 'react';
import { Sparkles } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';

export default function Analysis({ analysis, setAnalysis, toast }) {
  return (
    <>
      <div className="row spread sectionheading">
        <h2>Brand intelligence</h2>
        <Btn
          primary
          onClick={() => {
            setAnalysis(true);
            toast('Sample analysis refreshed');
          }}
        >
          <Sparkles size={17} /> Run demo analysis
        </Btn>
      </div>
      {analysis && (
        <>
          <div className="two">
            <Card>
              <h3>Page health score</h3>
              <div className="score">
                <div>
                  <strong>78</strong>
                  <small>/ 100</small>
                </div>
              </div>
              <p className="muted">
                Good foundation. Improve posting consistency and response times.
              </p>
              <div className="progress">
                <i style={{ width: '78%' }} />
              </div>
            </Card>
            <Card>
              <h3>AI recommendations</h3>
              {[
                'Post 3–4 times per week during evening hours.',
                'Prioritize short product videos and customer stories.',
                'Respond to customer inquiries within 15 minutes.',
                'Use Bangla captions for local audience engagement.',
              ].map((t) => (
                <div className="recommend" key={t}>
                  <Sparkles size={18} />
                  {t}
                </div>
              ))}
            </Card>
          </div>
          <h2 className="sectionheading">SWOT analysis</h2>
          <div className="two">
            {[
              ['Strengths', 'Clear brand identity; growing community.'],
              ['Weaknesses', 'Inconsistent content frequency; limited video assets.'],
              ['Opportunities', 'Short-form video, seasonal offers, creator collaborations.'],
              ['Threats', 'Competitive pricing and changing platform reach.'],
            ].map(([a, b]) => (
              <Card key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </Card>
            ))}
          </div>
          <Card>
            <h3>Competitor overview</h3>
            <p className="muted">Illustrative competitor data — not live research.</p>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Brand</th>
                    <th>Content frequency</th>
                    <th>Engagement</th>
                    <th>Opportunity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Brand A</td>
                    <td>5/week</td>
                    <td>4.2%</td>
                    <td>Product reels</td>
                  </tr>
                  <tr>
                    <td>Brand B</td>
                    <td>3/week</td>
                    <td>3.6%</td>
                    <td>Customer stories</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </>
  );
}
