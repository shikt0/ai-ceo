import React from 'react';
import { Card } from '../ui.jsx';
import PostCard from '../PostCard.jsx';

export default function Content({
  page,
  filter,
  setFilter,
  search,
  setSearch,
  filtered,
  edit,
  change,
}) {
  return (
    <>
      <div className="row spread toolbar">
        <div className="tabs">
          {(page === 'Approvals'
            ? ['All', 'Pending', 'Approved', 'Rejected']
            : ['All', 'Image', 'Reel', 'Draft', 'Scheduled']
          ).map((f) => (
            <button key={f} className={filter === f ? 'selected' : ''} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <input
          placeholder="Search content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="postgrid">
        {filtered
          .filter((p) => page !== 'Approvals' || p.status !== 'Draft')
          .map((p) => (
            <PostCard edit={edit} change={change} key={p.id} post={p} />
          ))}
      </div>
      {!filtered.length && (
        <Card>
          <p className="empty">No matching content.</p>
        </Card>
      )}
    </>
  );
}
