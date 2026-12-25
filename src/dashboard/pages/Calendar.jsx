import React from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';

export default function Calendar({ month, setMonth, posts, newPost, edit }) {
  return (
    <Card>
      <div className="row spread">
        <div className="row">
          <Btn onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>
            <ChevronLeft size={17} />
          </Btn>
          <h2>{month.toLocaleString('en', { month: 'long', year: 'numeric' })}</h2>
          <Btn onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>
            <ChevronRight size={17} />
          </Btn>
        </div>
        <Btn onClick={() => setMonth(new Date(2026, 11, 1))}>Demo month</Btn>
      </div>
      <div className="calendar">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((x) => (
          <div className="weekday" key={x}>
            {x}
          </div>
        ))}
        {Array.from(
          {
            length:
              Math.ceil(
                (month.getDay() +
                  new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) /
                  7,
              ) * 7,
          },
          (_, i) => {
            let day = i - month.getDay() + 1;
            let valid =
              day > 0 && day <= new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
            let ds =
              month.getFullYear() +
              '-' +
              String(month.getMonth() + 1).padStart(2, '0') +
              '-' +
              String(day).padStart(2, '0');
            return (
              <div className={'day ' + (!valid ? 'blank' : '')} key={i}>
                {valid && (
                  <>
                    <div className="row spread">
                      <b>{day}</b>
                      <button
                        className="iconbtn dayplus"
                        aria-label="Add post"
                        onClick={() => newPost(ds)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    {posts
                      .filter((p) => p.date === ds)
                      .map((p) => (
                        <button className={'event ' + p.theme} key={p.id} onClick={() => edit(p)}>
                          {p.title}
                        </button>
                      ))}
                  </>
                )}
              </div>
            );
          },
        )}
      </div>
    </Card>
  );
}
