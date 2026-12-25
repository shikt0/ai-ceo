import React from 'react';
import { Plus } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';

export default function TeamTasks({ tasks, setTasks, setModal }) {
  return (
    <>
      <div className="row spread sectionheading">
        <h2>Creative production board</h2>
        <Btn primary onClick={() => setModal('task')}>
          <Plus size={16} /> New task
        </Btn>
      </div>
      <div className="kanban">
        {['To do', 'In progress', 'Done'].map((s) => (
          <Card key={s}>
            <h3>
              {s} <span className="count">{tasks.filter((t) => t.status === s).length}</span>
            </h3>
            {tasks
              .filter((t) => t.status === s)
              .map((t) => (
                <div className="task" key={t.id}>
                  <b>{t.title}</b>
                  <p className="muted small">
                    {t.owner} · {t.due}
                  </p>
                  <select
                    value={t.status}
                    onChange={(e) =>
                      setTasks(
                        tasks.map((x) => (x.id === t.id ? { ...x, status: e.target.value } : x)),
                      )
                    }
                  >
                    {['To do', 'In progress', 'Done'].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
              ))}
          </Card>
        ))}
      </div>
    </>
  );
}
