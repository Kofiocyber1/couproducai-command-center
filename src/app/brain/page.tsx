'use client';
import { useState } from 'react';
import StatCard from '@/components/StatCard';
import { MEMORY_FACTS } from '@/lib/mock-data';
import { Brain, Search, FileText, Link, Upload } from 'lucide-react';

export default function BrainPage() {
  const [activeTab, setActiveTab] = useState<'note' | 'url' | 'file'>('note');
  const [searchQuery, setSearchQuery] = useState('');
  const [inputValue, setInputValue] = useState('');

  const categories = [...new Set(MEMORY_FACTS.map(f => f.category))];
  const filtered = MEMORY_FACTS.filter(f =>
    f.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="page-header">
        <h1>🧠 Second Brain</h1>
        <p>CouProducAi&apos;s knowledge base and memory</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Stored Facts" value={MEMORY_FACTS.length} badge="core memory" color="orange" icon={<Brain size={18}/>} stagger={1} />
        <StatCard label="Categories" value={categories.length} color="blue" stagger={2} />
        <StatCard label="Queued Items" value={0} badge="all processed" color="green" stagger={3} />
      </div>

      <div className="type-tabs">
        <button className={`type-tab ${activeTab === 'note' ? 'active' : ''}`} onClick={() => setActiveTab('note')}>
          <FileText size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> Quick Note
        </button>
        <button className={`type-tab ${activeTab === 'url' ? 'active' : ''}`} onClick={() => setActiveTab('url')}>
          <Link size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> URL
        </button>
        <button className={`type-tab ${activeTab === 'file' ? 'active' : ''}`} onClick={() => setActiveTab('file')}>
          <Upload size={14} style={{ marginRight: 4, verticalAlign: -2 }} /> File Upload
        </button>
      </div>

      {activeTab === 'file' ? (
        <div className="drop-zone" style={{ marginBottom: '1.5rem' }}>
          <Upload size={32} style={{ marginBottom: '0.5rem' }} />
          <div>Drop files here or click to upload</div>
          <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>PDF, TXT, MD files supported</div>
        </div>
      ) : (
        <div style={{ marginBottom: '1.5rem' }}>
          <textarea
            className="settings-textarea"
            placeholder={activeTab === 'note' ? 'Type a fact, insight, or note to remember...' : 'Paste a URL to save and process...'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{ minHeight: 80 }}
          />
          <button className="save-btn" style={{ marginTop: '0.5rem' }}>Save to Memory</button>
        </div>
      )}

      <div className="search-wrapper">
        <Search size={16} />
        <input
          className="search-input"
          placeholder="Search memories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {filtered.map((fact, i) => (
        <div key={fact.id} className="memory-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <span className="category-tag">{fact.category}</span>
          <div style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>{fact.content}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{fact.timestamp}</div>
        </div>
      ))}
    </>
  );
}
