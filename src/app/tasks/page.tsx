'use client';
import { useState } from 'react';
import { KANBAN_TASKS, ACTIVITY_FEED } from '@/lib/mock-data';
import { Heart, MessageSquare, Wrench, Zap } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  heartbeat: <Heart size={14} />,
  message: <MessageSquare size={14} />,
  tool: <Wrench size={14} />,
  error: <Zap size={14} />,
};

export default function TasksPage() {
  const [tab, setTab] = useState<'tasks' | 'agent'>('tasks');

  return (
    <>
      <div className="page-header">
        <h1>✅ Tasks & Projects</h1>
        <p>Your tasks and agent activity side by side</p>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'tasks' ? 'active' : ''}`} onClick={() => setTab('tasks')}>Your Tasks</button>
        <button className={`tab ${tab === 'agent' ? 'active' : ''}`} onClick={() => setTab('agent')}>Agent Actions</button>
      </div>

      {tab === 'tasks' ? (
        <div className="kanban">
          {(['todo', 'inProgress', 'done'] as const).map((col) => {
            const labels = { todo: 'To Do', inProgress: 'In Progress', done: 'Complete' };
            const colors = { todo: 'var(--brand-blue)', inProgress: 'var(--brand-orange)', done: 'var(--brand-green)' };
            const tasks = KANBAN_TASKS[col];
            return (
              <div key={col} className="kanban-column">
                <div className="kanban-header">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: colors[col], display: 'inline-block' }} />
                  {labels[col]}
                  <span className="kanban-count">{tasks.length}</span>
                </div>
                {tasks.map((task) => (
                  <div key={task.id} className="kanban-card">
                    <span className={`priority-dot ${task.priority}`} />
                    {task.title}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {['heartbeat', 'message', 'tool', 'error'].map((type) => {
              const count = ACTIVITY_FEED.filter(a => a.type === type).length;
              const labels: Record<string, string> = { heartbeat: 'Heartbeats', message: 'Messages', tool: 'Tool Calls', error: 'Errors' };
              return (
                <div key={type} style={{ padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{count}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{labels[type]}</div>
                </div>
              );
            })}
          </div>
          <div className="activity-feed">
            {ACTIVITY_FEED.map((item) => (
              <div key={item.id} className="activity-item">
                <div className={`activity-icon ${item.type}`}>{ICON_MAP[item.type]}</div>
                <div className="activity-text">{item.text}</div>
                <div className="activity-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
