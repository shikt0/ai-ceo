import React, { useState } from 'react';
import { ArrowRight, Bell, ChevronRight, Menu, Search } from 'lucide-react';
import { Btn } from './ui.jsx';

export default function Header({
  page,
  user,
  go,
  onLogout,
  pendingCount,
  onOpenMenu,
  onOpenSearch,
}) {
  const [notifications, setNotifications] = useState(false),
    [profileOpen, setProfileOpen] = useState(false);
  return (
    <header>
      <div className="row">
        <button className="iconbtn mobile-menu" onClick={onOpenMenu}>
          <Menu size={22} />
        </button>
        <span className="breadcrumb">
          Workspace <ChevronRight size={14} /> <b>{page}</b>
        </span>
      </div>
      <div className="headeractions">
        <button className="searchbtn" onClick={onOpenSearch}>
          <Search size={17} /> <span>Search anything</span>
          <kbd>⌘ K</kbd>
        </button>
        <button
          className="iconbtn bell"
          onClick={() => {
            setNotifications(!notifications);
            setProfileOpen(false);
          }}
          aria-label="Notifications"
        >
          <Bell size={20} />
          <i />
        </button>
        <div className="profile-menu-wrap">
          <button
            type="button"
            className="avatar headeravatar profile-trigger"
            title="Account menu"
            aria-label="Account menu"
            aria-expanded={profileOpen}
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifications(false);
            }}
          >
            {user.name
              .trim()
              .split(/\s+/)
              .map((n) => n[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </button>
          {profileOpen && (
            <>
              <div className="profile-dismiss" onClick={() => setProfileOpen(false)} />
              <div className="profile-dropdown">
                <div className="profile-details">
                  <div className="avatar">
                    {user.name
                      .trim()
                      .split(/\s+/)
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </div>
                  <div>
                    <b>{user.name}</b>
                    <small>{user.email}</small>
                  </div>
                </div>
                <div className="profile-divider" />
                <button
                  type="button"
                  className="profile-signout"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                >
                  <ArrowRight size={17} /> Log out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      {notifications && (
        <div className="notification">
          <h3>Notifications</h3>
          <p>{pendingCount} content items need your review.</p>
          <Btn
            onClick={() => {
              go('Approvals');
              setNotifications(false);
            }}
          >
            View approvals
          </Btn>
        </div>
      )}
    </header>
  );
}
