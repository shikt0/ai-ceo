import React from 'react';
import { ArrowUpRight, Check, Facebook, Film, Image, Instagram } from 'lucide-react';
import { Btn, Card, Tag } from './ui.jsx';

function Art({ post }) {
  return (
    <div className={'art ' + post.theme}>
      <span className="artbrand">THE SHAKIB EDIT</span>
      <div className="orb" />
      <div className="arttext">
        {post.title.split(' ').slice(0, 2).join(' ')}
        <em>{post.title.split(' ').slice(2).join(' ') || 'collection'}</em>
      </div>
      <span className="artbottom">
        MADE FOR EVERYDAY <ArrowUpRight size={13} />
      </span>
      <span className="articon">
        {post.type === 'Reel' ? <Film size={16} /> : <Image size={16} />}
      </span>
    </div>
  );
}

export default function PostCard({ post, edit, change }) {
  return (
    <Card cls="postcard">
      <Art post={post} />
      <div className="postbody">
        <div className="row spread">
          <Tag value={post.status} />
          <span className="muted small">
            {post.platform === 'Instagram' ? <Instagram size={14} /> : <Facebook size={14} />}{' '}
            {post.platform}
          </span>
        </div>
        <h3>{post.title}</h3>
        <p className="muted small">
          {post.date} · {post.time} · {post.type}
        </p>
        <p className="caption-preview">{post.caption}</p>
        <div className="row wrap">
          <Btn onClick={() => edit(post)}>Edit</Btn>
          {post.status === 'Pending' ? (
            <>
              <Btn primary onClick={() => change(post.id, 'Approved')}>
                <Check size={15} />
                Approve
              </Btn>
              <Btn onClick={() => change(post.id, 'Rejected')}>Reject</Btn>
            </>
          ) : post.status === 'Approved' ? (
            <Btn primary onClick={() => change(post.id, 'Scheduled')}>
              Schedule
            </Btn>
          ) : post.status === 'Draft' || post.status === 'Rejected' ? (
            <Btn primary onClick={() => change(post.id, 'Pending')}>
              Submit review
            </Btn>
          ) : (
            <Btn onClick={() => change(post.id, 'Draft')}>Unschedule</Btn>
          )}
        </div>
      </div>
    </Card>
  );
}
