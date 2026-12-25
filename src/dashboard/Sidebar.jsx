import React from 'react';
import { ArrowRight, ChevronDown, MoreHorizontal, Sparkles, X } from 'lucide-react';
import { nav } from './navigation.js';

export default function Sidebar({
  open,
  setOpen,
  page,
  go,
  businessName,
  plan,
  user,
  onLogout,
  pendingCount,
}) {
  return (
    <>
      {' '}
      <aside className={open ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <span className="logo">
            <Sparkles size={23} />
          </span>
          <div>
            AI<span>CEO</span>
            <small>MARKETING WORKSPACE</small>
          </div>
          <button className="mobile-close iconbtn" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="workspace">
          <div className="avatar business">L</div>
          <div>
            <b>{businessName}</b>
            <small>Business workspace</small>
          </div>
          <ChevronDown size={14} />
        </div>
        <div className="navlabel">WORKSPACE</div>
        <nav>
          {nav.map(([label, I], i) => (
            <React.Fragment key={label}>
              {i === 8 && <div className="navlabel secondary">MANAGE</div>}
              <button className={page === label ? 'nav active' : 'nav'} onClick={() => go(label)}>
                <I size={18} />
                <span>{label}</span>
                {label === 'Approvals' && pendingCount > 0 && (
                  <span className="navcount">{pendingCount}</span>
                )}
              </button>
            </React.Fragment>
          ))}
        </nav>
        <div className="sidebottom">
          <div className="mini-plan">
            <div className="row">
              <Sparkles size={16} />
              <b>{plan} plan</b>
            </div>
            <p>20 image posts · 10 videos / month</p>
            <button onClick={() => go('Billing')}>
              Manage subscription <ArrowRight size={13} />
            </button>
          </div>
          <div className="profile">
            <div className="avatar">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
            <div>
              <b>{user.name}</b>
              <small>Business owner</small>
            </div>
            <MoreHorizontal size={18} />
          </div>
          <button className="btn logout-btn" onClick={onLogout}>
            Sign out <ArrowRight size={15} />
          </button>
        </div>
      </aside>
      {open && <div className="overlay" onClick={() => setOpen(false)} />}
    </>
  );
}
