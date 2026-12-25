import React from 'react';
import { Check } from 'lucide-react';
import { Card, Tag, Btn } from '../ui.jsx';

const money = (n) => '৳' + n.toLocaleString();

export default function Billing({ plan, setPlan, toast }) {
  return (
    <>
      <div className="kanban">
        {[
          ['Starter', 1500, '20 image posts', 'AI captions & scheduling'],
          ['Growth', 3500, '20 images + 10 videos', 'AI replies & analysis'],
          ['Pro', 7000, 'Expanded video content', 'Dedicated account manager'],
        ].map(([n, p, a, b]) => (
          <Card cls={plan === n ? 'price current' : 'price'} key={n}>
            <Tag value={plan === n ? 'Current' : 'Available'} />
            <h2>{n}</h2>
            <strong>
              {money(p)}
              <small>/ month</small>
            </strong>
            <p>
              <Check size={16} />
              {a}
            </p>
            <p>
              <Check size={16} />
              {b}
            </p>
            <p>
              <Check size={16} />
              Monthly report
            </p>
            <Btn
              primary={n !== plan}
              onClick={() => {
                setPlan(n);
                toast('Demo plan changed to ' + n);
              }}
            >
              {plan === n ? 'Current plan' : 'Select plan'}
            </Btn>
          </Card>
        ))}
      </div>
      <Card>
        <h3>Payment methods</h3>
        <div className="row wrap">
          <Btn onClick={() => toast('bKash payment is simulated')}>bKash</Btn>
          <Btn onClick={() => toast('Nagad payment is simulated')}>Nagad</Btn>
        </div>
        <p className="muted">No real payment is collected.</p>
      </Card>
    </>
  );
}
