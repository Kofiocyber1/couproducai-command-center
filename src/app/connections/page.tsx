'use client';
import { CONNECTIONS } from '@/lib/mock-data';
import { Plug } from 'lucide-react';

export default function ConnectionsPage() {
  const activeCount = CONNECTIONS.filter(c => c.status === 'active').length;

  return (
    <>
      <div className="page-header">
        <h1>🔌 Connections</h1>
        <p>Every integration powering CouProducAi</p>
      </div>

      <div className="connections-progress">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontWeight: 600 }}>{activeCount} / {CONNECTIONS.length} connected</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{Math.round((activeCount / CONNECTIONS.length) * 100)}% active</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${(activeCount / CONNECTIONS.length) * 100}%` }} />
        </div>
      </div>

      <div className="connections-grid">
        {CONNECTIONS.map((conn, i) => (
          <div key={i} className={`connection-card ${conn.status === 'inactive' ? 'inactive' : ''}`} style={{ animationDelay: `${i * 0.05}s` }}>
            <div className="connection-logo" style={{ background: `${conn.color}20`, fontSize: '1.3rem' }}>
              {conn.icon}
            </div>
            <div className="connection-info">
              <div className="connection-name">
                {conn.name}
                {conn.via && <span className="via-badge">via {conn.via}</span>}
              </div>
              <div className="connection-desc">{conn.desc}</div>
            </div>
            {conn.status === 'active' ? (
              <span className="status-badge active">Active</span>
            ) : (
              <button className="connect-btn">Connect</button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
