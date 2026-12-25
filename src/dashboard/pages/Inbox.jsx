import React from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Card, Btn } from '../ui.jsx';
import { initialChats } from '../demoData.js';

export default function Inbox({ chat, setChat, reply, setReply, sent, setSent, toast }) {
  return (
    <Card cls="inbox">
      <div className="chatlist">
        <h3>
          Conversations <span className="count">{initialChats.length}</span>
        </h3>
        {initialChats.map((c, i) => (
          <button
            key={c.name}
            className={chat === i ? 'chat selected' : 'chat'}
            onClick={() => {
              setChat(i);
              setReply('');
            }}
          >
            <div className="avatar">{c.initial}</div>
            <div>
              <b>{c.name}</b>
              <p>{c.text}</p>
              <small>{c.channel}</small>
            </div>
          </button>
        ))}
      </div>
      <div className="conversation">
        <div className="row spread chathead">
          <div className="row">
            <div className="avatar">{initialChats[chat].initial}</div>
            <div>
              <b>{initialChats[chat].name}</b>
              <p className="muted small">{initialChats[chat].channel}</p>
            </div>
          </div>
          <span className="chip">
            <Sparkles size={14} /> AI assisted
          </span>
        </div>
        <div className="messages">
          <span className="muted small">{initialChats[chat].time}</span>
          <div className="bubble incoming">{initialChats[chat].text}</div>
          {(sent[chat] || []).map((s, i) => (
            <div key={i} className="bubble outgoing">
              {s}
            </div>
          ))}
          <div className="suggest">
            <b>
              <Sparkles size={15} /> Suggested reply (sample)
            </b>
            <p>{initialChats[chat].reply}</p>
            <Btn onClick={() => setReply(initialChats[chat].reply)}>Use reply</Btn>
          </div>
        </div>
        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault();
            if (reply.trim()) {
              setSent({ ...sent, [chat]: [...(sent[chat] || []), reply] });
              setReply('');
              toast('Demo reply sent');
            }
          }}
        >
          <input
            placeholder="Write a reply..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          <Btn primary type="submit">
            <Send size={17} />
          </Btn>
        </form>
      </div>
    </Card>
  );
}
