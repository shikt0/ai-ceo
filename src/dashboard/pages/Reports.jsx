import React from 'react';
import { AlertCircle, Download, FileText } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';
import { Graph, Metrics } from '../Charts.jsx';

function exportReport() {
  let a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob(
      ['Metric,December 2026\\nReach,24800\\nEngagement,5.8%\\nNew followers,386\\nMessages,142'],
      { type: 'text/csv' },
    ),
  );
  a.download = 'AI-CEO-december-demo.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Demo report downloaded');
}

export default function Reports() {
  return (
    <>
      <div className="row spread sectionheading">
        <h2>December 2026 report</h2>
        <div className="row wrap">
          <Btn onClick={exportReport}>
            <Download size={17} /> CSV
          </Btn>
          <Btn primary onClick={() => window.print()}>
            <FileText size={17} /> Print / Save PDF
          </Btn>
        </div>
      </div>
      <Metrics />
      <Graph />
      <Card>
        <h3>Monthly insights</h3>
        <p>
          Sample results show stronger engagement on reels and seasonal campaigns. Focus on
          consistent publishing and faster customer replies next month.
        </p>
        <div className="info">
          <AlertCircle size={17} /> All analytics are illustrative demo data.
        </div>
      </Card>
    </>
  );
}
