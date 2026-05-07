import { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  badge?: string;
  color: 'orange' | 'blue' | 'green' | 'red' | 'purple' | 'yellow';
  icon?: ReactNode;
  stagger?: number;
}

export default function StatCard({ label, value, badge, color, icon, stagger = 0 }: StatCardProps) {
  return (
    <div className={`stat-card ${color} stagger-${stagger}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div className="stat-card-label">{label}</div>
        {icon && <span style={{ color: 'var(--text-muted)', opacity: 0.5 }}>{icon}</span>}
      </div>
      <div className="stat-card-value">{value}</div>
      {badge && <span className="stat-card-badge">{badge}</span>}
    </div>
  );
}
