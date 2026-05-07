'use client';
import { useState } from 'react';
import StatCard from '@/components/StatCard';
import { CONTENT_ITEMS } from '@/lib/mock-data';
import { TvMinimalPlay, Eye, TrendingUp, BarChart3 } from 'lucide-react';

function getOutlierClass(score: number) {
  if (score >= 3) return 'viral';
  if (score >= 1.5) return 'above';
  if (score >= 0.8) return 'normal';
  return 'below';
}

export default function ContentPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const totalViews = CONTENT_ITEMS.reduce((s, c) => s + c.views, 0);
  const avgEngagement = (CONTENT_ITEMS.reduce((s, c) => s + c.engagement, 0) / CONTENT_ITEMS.length).toFixed(1);
  const avgOutlier = (CONTENT_ITEMS.reduce((s, c) => s + c.outlier, 0) / CONTENT_ITEMS.length).toFixed(1);

  return (
    <>
      <div className="page-header">
        <h1>📺 Content Intel</h1>
        <p>Analytics and performance tracking</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Videos Tracked" value={CONTENT_ITEMS.length} badge="YouTube" color="red" icon={<TvMinimalPlay size={18}/>} stagger={1} />
        <StatCard label="Total Views" value={totalViews.toLocaleString()} badge="+2.4k this week" color="blue" icon={<Eye size={18}/>} stagger={2} />
        <StatCard label="Avg Engagement" value={`${avgEngagement}%`} badge="↑ 1.2%" color="green" icon={<TrendingUp size={18}/>} stagger={3} />
        <StatCard label="Avg Outlier Score" value={`${avgOutlier}×`} badge="baseline" color="orange" icon={<BarChart3 size={18}/>} stagger={4} />
      </div>

      <div className="content-grid">
        {CONTENT_ITEMS.map((item, i) => (
          <div key={item.id} className="content-card" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => setExpanded(expanded === item.id ? null : item.id)}>
            <div className="content-thumbnail">
              <TvMinimalPlay size={32} />
              <span className={`outlier-badge ${getOutlierClass(item.outlier)}`}>{item.outlier}×</span>
            </div>
            <div className="content-info">
              <div className="content-title">{item.title}</div>
              <div className="content-meta">{item.views.toLocaleString()} views · {item.engagement}% engagement</div>
              {expanded === item.id && (
                <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: 'var(--bg-hover)', borderRadius: 8, fontSize: '0.8rem' }}>
                  <div style={{ marginBottom: '0.4rem' }}><strong>Outlier Score:</strong> {item.outlier}× average</div>
                  <div style={{ marginBottom: '0.4rem' }}><strong>Category:</strong> {item.category}</div>
                  <div style={{ marginBottom: '0.4rem' }}><strong>Engagement:</strong> {item.engagement}% ({item.engagement > 7 ? 'above' : 'at'} baseline)</div>
                  <div style={{ color: 'var(--brand-orange)', fontStyle: 'italic', marginTop: '0.5rem' }}>
                    💡 {item.outlier >= 2 ? 'This content resonated. Create follow-up pieces expanding on this topic.' : 'Consider a stronger hook or trending topic angle.'}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
