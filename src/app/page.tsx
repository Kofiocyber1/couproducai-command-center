'use client';
import StatCard from '@/components/StatCard';
import { ACTIVITY_FEED, AGENT_CONFIG } from '@/lib/mock-data';
import { MessageSquare, Wrench, RefreshCw, Clock, Heart, Zap, Send, FileText } from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  heartbeat: <Heart size={14} />,
  message: <MessageSquare size={14} />,
  tool: <Wrench size={14} />,
  error: <Zap size={14} />,
};

export default function CommandCenter() {
  return (
    <>
      <div className="page-header">
        <h1>🏠 Command Center</h1>
        <p>Real-time overview of CouProducAi</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Messages Handled" value="1,247" badge="+23 today" color="orange" icon={<MessageSquare size={18}/>} stagger={1} />
        <StatCard label="Tool Calls" value="856" badge="+12 today" color="blue" icon={<Wrench size={18}/>} stagger={2} />
        <StatCard label="Content Synced" value="342" badge="+5 today" color="green" icon={<RefreshCw size={18}/>} stagger={3} />
        <StatCard label="Agent Uptime" value="99.2%" badge="14d 6h" color="red" icon={<Clock size={18}/>} stagger={4} />
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title"><MessageSquare size={14} /> Live Activity Feed</div>
          <div className="activity-feed">
            {ACTIVITY_FEED.map((item) => (
              <div key={item.id} className="activity-item">
                <div className={`activity-icon ${item.type}`}>{ICON_MAP[item.type]}</div>
                <div className="activity-text" dangerouslySetInnerHTML={{ __html: item.text }} />
                <div className="activity-time">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title"><Zap size={14} /> Quick Actions</div>
          <div className="quick-actions">
            <button className="action-btn"><Heart size={16} /> Send Heartbeat</button>
            <button className="action-btn"><RefreshCw size={16} /> Sync Content</button>
            <button className="action-btn"><Send size={16} /> Run Daily Brief</button>
            <button className="action-btn"><FileText size={16} /> View Logs</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><Wrench size={14} /> Agent Configuration</div>
        <div className="config-grid">
          {AGENT_CONFIG.map((item, i) => (
            <div key={i} className="config-item">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
