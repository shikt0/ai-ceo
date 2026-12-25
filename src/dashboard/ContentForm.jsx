import React from 'react';
import { Sparkles } from 'lucide-react';
import { Btn } from './ui.jsx';

export default function ContentForm({ draft, setDraft, savePost, businessName, onCancel }) {
  return (
    <form onSubmit={savePost}>
      <div className="fields">
        <label>
          Content title
          <input
            required
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </label>
        <div className="two compact">
          <label>
            Publish date
            <input
              type="date"
              required
              value={draft.date}
              onChange={(e) => setDraft({ ...draft, date: e.target.value })}
            />
          </label>
          <label>
            Time
            <input
              type="time"
              value={draft.time}
              onChange={(e) => setDraft({ ...draft, time: e.target.value })}
            />
          </label>
          <label>
            Platform
            <select
              value={draft.platform}
              onChange={(e) => setDraft({ ...draft, platform: e.target.value })}
            >
              <option>Instagram</option>
              <option>Facebook</option>
            </select>
          </label>
          <label>
            Format
            <select
              value={draft.type}
              onChange={(e) => setDraft({ ...draft, type: e.target.value })}
            >
              <option>Image</option>
              <option>Reel</option>
            </select>
          </label>
        </div>
        <label>
          Caption
          <textarea
            value={draft.caption}
            onChange={(e) => setDraft({ ...draft, caption: e.target.value })}
          />
        </label>
        <Btn
          type="button"
          onClick={() =>
            setDraft({
              ...draft,
              caption:
                'Discover ' +
                (draft.title || 'our latest collection') +
                ' from ' +
                businessName +
                '. Find your favorites today! #ShopLocal',
            })
          }
        >
          <Sparkles size={16} /> Generate sample caption
        </Btn>
      </div>
      <div className="row end">
        <Btn type="button" onClick={onCancel}>
          Cancel
        </Btn>
        <Btn primary type="submit">
          Save content
        </Btn>
      </div>
    </form>
  );
}
