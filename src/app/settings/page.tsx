'use client';
import { useState } from 'react';
import { SOUL_PROMPT, AGENT_CONFIG } from '@/lib/mock-data';
import { User, Cpu, DollarSign, Calendar, Volume2 } from 'lucide-react';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  Model: <Cpu size={16} />,
  Cost: <DollarSign size={16} />,
  Schedule: <Calendar size={16} />,
  Memory: <Cpu size={16} />,
  Voice: <Volume2 size={16} />,
};

export default function SettingsPage() {
  const [soul, setSoul] = useState(SOUL_PROMPT);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');

  const handleSave = () => {
    setSaveState('saving');
    setTimeout(() => {
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000);
    }, 800);
  };

  const categories = [...new Set(AGENT_CONFIG.map(c => c.category))];

  return (
    <>
      <div className="page-header">
        <h1>⚙️ Settings</h1>
        <p>Configure CouProducAi&apos;s personality and behavior</p>
      </div>

      <div className="settings-section">
        <h2><User size={18} /> Personality & Character</h2>
        <textarea
          className="settings-textarea"
          value={soul}
          onChange={(e) => setSoul(e.target.value)}
          spellCheck={false}
        />
        <button
          className={`save-btn ${saveState === 'saved' ? 'saved' : ''}`}
          onClick={handleSave}
          disabled={saveState === 'saving'}
        >
          {saveState === 'idle' && 'Save Changes'}
          {saveState === 'saving' && 'Saving...'}
          {saveState === 'saved' && '✓ Saved'}
        </button>
      </div>

      {categories.map((cat) => (
        <div key={cat} className="settings-section">
          <h2>{CATEGORY_ICONS[cat] || <Cpu size={18} />} {cat}</h2>
          {AGENT_CONFIG.filter(c => c.category === cat).map((item, i) => (
            <div key={i} className="config-item">
              <span>{item.label}</span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
