import React, { useState } from 'react';
import { CheckCircle2, Plus, X } from 'lucide-react';
import { Btn } from './ui.jsx';
import { nav } from './navigation.js';
import { initialPosts, initialTasks } from './demoData.js';
import usePersist from './usePersist.js';
import Overview from './pages/Overview.jsx';
import BusinessSetup from './pages/BusinessSetup.jsx';
import Analysis from './pages/Analysis.jsx';
import Calendar from './pages/Calendar.jsx';
import Content from './pages/Content.jsx';
import Inbox from './pages/Inbox.jsx';
import TeamTasks from './pages/TeamTasks.jsx';
import Reports from './pages/Reports.jsx';
import Billing from './pages/Billing.jsx';
import SettingsPanel from './pages/SettingsPanel.jsx';
import Sidebar from './Sidebar.jsx';
import Header from './Header.jsx';
import ContentForm from './ContentForm.jsx';

export default function Dashboard({ user, onLogout }) {
  const [page, setPage] = useState('Overview'),
    [open, setOpen] = useState(false),
    [notice, setNotice] = useState(''),
    [modal, setModal] = useState(null),
    [search, setSearch] = useState('');
  const [posts, setPosts] = usePersist(user.id + '-aiceo-posts-v1', initialPosts),
    [tasks, setTasks] = usePersist(user.id + '-aiceo-tasks-v1', initialTasks),
    [biz, setBiz] = usePersist(user.id + '-aiceo-biz-v1', {
      name: 'Shakib Lifestyle',
      industry: 'Fashion & lifestyle',
      audience: 'Young adults in Bangladesh',
      language: 'Bangla & English',
      description: 'Contemporary clothing and everyday essentials for confident living.',
      facebook: true,
      instagram: true,
    }),
    [plan, setPlan] = usePersist(user.id + '-aiceo-plan-v1', 'Growth'),
    [sent, setSent] = usePersist(user.id + '-aiceo-sent-v1', {}),
    [analysis, setAnalysis] = usePersist(user.id + '-aiceo-analysis-v1', true);
  const [month, setMonth] = useState(new Date(2026, 11, 1)),
    [filter, setFilter] = useState('All'),
    [chat, setChat] = useState(0),
    [reply, setReply] = useState(''),
    [draft, setDraft] = useState({
      title: '',
      date: '2026-12-20',
      time: '10:00',
      platform: 'Instagram',
      type: 'Image',
      caption: '',
    }),
    [taskTitle, setTaskTitle] = useState('');
  function go(p) {
    setPage(p);
    setOpen(false);
    setFilter('All');
    setSearch('');
  }
  function toast(s) {
    setNotice(s);
    setTimeout(() => setNotice((n) => (n === s ? '' : n)), 3500);
  }
  function change(id, status) {
    setPosts((p) => p.map((x) => (x.id === id ? { ...x, status } : x)));
    toast('Content updated: ' + status);
  }
  function edit(post) {
    setDraft({ ...post });
    setModal('post');
  }
  function newPost(date) {
    setDraft({
      title: '',
      date: date || '2026-12-20',
      time: '10:00',
      platform: 'Instagram',
      type: 'Image',
      caption: '',
    });
    setModal('post');
  }
  function savePost(e) {
    e.preventDefault();
    const item = {
      ...draft,
      id: draft.id || Date.now(),
      theme: draft.theme || 'green',
      status: draft.status || 'Draft',
    };
    setPosts((p) => (draft.id ? p.map((x) => (x.id === draft.id ? item : x)) : [...p, item]));
    setModal(null);
    toast('Content saved');
  }
  const pending = posts.filter((p) => p.status === 'Pending'),
    filtered = posts.filter(
      (p) =>
        (filter === 'All' || p.status === filter || p.type === filter) &&
        p.title.toLowerCase().includes(search.toLowerCase()),
    );
  const heading = {
    Overview: [
      'Good evening, ' + user.name + '!',
      'Here’s what’s happening with your marketing today.',
    ],
    'Business setup': ['Business setup', 'Give AI CEO the context to market your business.'],
    'AI analysis': [
      'AI business analysis',
      'Understand your brand, audience and growth opportunities.',
    ],
    'Content calendar': ['Content calendar', 'Plan, organize and schedule your content.'],
    'Content studio': ['Content studio', 'Create and refine your social media content.'],
    Approvals: ['Approval center', 'Review content before it goes live.'],
    'AI inbox': ['AI inbox', 'Manage customer conversations in one workspace.'],
    'Team tasks': ['Team tasks', 'Coordinate your creative team and deliverables.'],
    Reports: ['Performance reports', 'Understand what works and what to improve.'],
    Billing: ['Plans & billing', 'Manage your subscription and payment preferences.'],
    Settings: ['Workspace settings', 'Manage your demo preferences.'],
  };
  return (
    <div className="shell">
      <Sidebar
        user={user}
        onLogout={onLogout}
        page={page}
        go={go}
        plan={plan}
        open={open}
        setOpen={setOpen}
        businessName={biz.name}
        pendingCount={pending.length}
      />
      <main>
        <Header
          user={user}
          onLogout={onLogout}
          page={page}
          go={go}
          pendingCount={pending.length}
          onOpenMenu={() => setOpen(true)}
          onOpenSearch={() => setModal('search')}
        />
        <div className="content">
          <div className="row spread pageheading">
            <div>
              <div className="eyebrow">
                <span /> YOUR AI MARKETING TEAM
              </div>
              <h1>{heading[page][0]}</h1>
              <p>{heading[page][1]}</p>
            </div>
            <div className="row">
              <span className="demo">DEMO WORKSPACE</span>
              {['Overview', 'Content calendar', 'Content studio'].includes(page) && (
                <Btn primary onClick={() => newPost()}>
                  <Plus size={18} /> Create content
                </Btn>
              )}
            </div>
          </div>
          {page === 'Overview' && (
            <Overview go={go} pending={pending} edit={edit} change={change} posts={posts} />
          )}
          {page === 'Business setup' && <BusinessSetup biz={biz} setBiz={setBiz} toast={toast} />}
          {page === 'AI analysis' && (
            <Analysis analysis={analysis} setAnalysis={setAnalysis} toast={toast} />
          )}
          {page === 'Content calendar' && (
            <Calendar
              month={month}
              setMonth={setMonth}
              posts={posts}
              newPost={newPost}
              edit={edit}
            />
          )}
          {(page === 'Content studio' || page === 'Approvals') && (
            <Content
              page={page}
              filter={filter}
              setFilter={setFilter}
              search={search}
              setSearch={setSearch}
              filtered={filtered}
              edit={edit}
              change={change}
            />
          )}
          {page === 'AI inbox' && (
            <Inbox
              chat={chat}
              setChat={setChat}
              reply={reply}
              setReply={setReply}
              sent={sent}
              setSent={setSent}
              toast={toast}
            />
          )}
          {page === 'Team tasks' && (
            <TeamTasks tasks={tasks} setTasks={setTasks} setModal={setModal} />
          )}
          {page === 'Reports' && <Reports />}
          {page === 'Billing' && <Billing plan={plan} setPlan={setPlan} toast={toast} />}
          {page === 'Settings' && (
            <SettingsPanel
              go={go}
              setPosts={setPosts}
              setTasks={setTasks}
              setSent={setSent}
              toast={toast}
            />
          )}
          <footer>
            AI CEO · Marketing workspace <span>UI prototype · Sample data only</span>
          </footer>
        </div>
      </main>
      {notice && (
        <div className="toast">
          <CheckCircle2 size={19} />
          {notice}
          <button className="iconbtn" onClick={() => setNotice('')}>
            <X size={16} />
          </button>
        </div>
      )}
      {modal && (
        <div className="modalback" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="row spread">
              <h2>
                {modal === 'post'
                  ? draft.id
                    ? 'Edit content'
                    : 'Create content'
                  : modal === 'task'
                    ? 'Create team task'
                    : 'Search workspace'}
              </h2>
              <button className="iconbtn" onClick={() => setModal(null)}>
                <X size={20} />
              </button>
            </div>
            {modal === 'post' ? (
              <ContentForm
                draft={draft}
                setDraft={setDraft}
                savePost={savePost}
                businessName={biz.name}
                onCancel={() => setModal(null)}
              />
            ) : modal === 'task' ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTasks([
                    ...tasks,
                    {
                      id: Date.now(),
                      title: taskTitle,
                      owner: 'Unassigned',
                      due: 'TBD',
                      status: 'To do',
                    },
                  ]);
                  setTaskTitle('');
                  setModal(null);
                  toast('Task created');
                }}
              >
                <div className="fields">
                  <label>
                    Task title
                    <input
                      required
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                    />
                  </label>
                </div>
                <Btn primary type="submit">
                  Create task
                </Btn>
              </form>
            ) : (
              <div className="fields">
                <input
                  autoFocus
                  placeholder="Find a page..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {nav
                  .filter(([n]) => n.toLowerCase().includes(search.toLowerCase()))
                  .map(([n, I]) => (
                    <Btn
                      key={n}
                      onClick={() => {
                        go(n);
                        setModal(null);
                      }}
                    >
                      <I size={17} />
                      {n}
                    </Btn>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
