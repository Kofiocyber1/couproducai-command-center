'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';
import {
  LayoutDashboard,
  Zap,
  CheckSquare,
  TvMinimalPlay,
  Brain,
  Plug,
  Settings,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Command Center', icon: LayoutDashboard, href: '/' },
  { label: 'Productivity', icon: Zap, href: '/productivity' },
  { label: 'Tasks', icon: CheckSquare, href: '/tasks' },
  { label: 'Content Intel', icon: TvMinimalPlay, href: '/content' },
  { label: 'Second Brain', icon: Brain, href: '/brain' },
  { label: 'Connections', icon: Plug, href: '/connections' },
  { label: 'Settings', icon: Settings, href: '/settings' },
];

const XP_CURRENT = 14500;
const XP_MAX = 20000;
const LEVEL = 7;
const TITLE = 'Field Agent';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      position: 'fixed',
      top: 0, left: 0,
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.25rem 0.75rem',
      zIndex: 100,
      overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        padding: '0 0.5rem',
        marginBottom: '1.25rem',
      }}>
        <Image src="/logo.png" alt="CouProducAi" width={36} height={36} style={{ borderRadius: 8 }} />
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em' }}>COUPRODUCAI</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 500 }}>v0.1.0</div>
        </div>
      </div>

      {/* Agent Status */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 10,
        padding: '0.75rem',
        marginBottom: '1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
      }}>
        <span style={{
          width: 10, height: 10,
          borderRadius: '50%',
          background: '#2ECC8F',
          boxShadow: '0 0 8px rgba(46,204,143,0.5)',
          animation: 'pulse 2s infinite',
          display: 'inline-block',
          flexShrink: 0,
        }} />
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>Agent Online</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>OpenAI · GPT-4o</div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.6rem 0.75rem',
                borderRadius: 8,
                fontSize: '0.875rem',
                fontWeight: isActive ? 600 : 400,
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--bg-elevated)' : 'transparent',
                opacity: isActive ? 1 : 0.72,
                transition: 'all 0.15s',
                textDecoration: 'none',
              }}
            >
              <Icon size={18} style={{ color: isActive ? 'var(--brand-orange)' : 'inherit' }} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <div style={{ padding: '0 0.25rem', marginBottom: '0.75rem' }}>
        <ThemeToggle />
      </div>

      {/* XP Bar */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 10,
        padding: '0.75rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>Level {LEVEL}</span>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{TITLE}</span>
        </div>
        <div style={{
          height: 6,
          background: 'var(--bg-hover)',
          borderRadius: 3,
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${(XP_CURRENT / XP_MAX) * 100}%`,
            height: '100%',
            borderRadius: 3,
            background: 'linear-gradient(90deg, var(--brand-orange), var(--brand-yellow))',
            transition: 'width 0.6s ease',
          }} />
        </div>
        <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: '0.3rem', textAlign: 'right' }}>
          {XP_CURRENT.toLocaleString()} / {XP_MAX.toLocaleString()} XP
        </div>
      </div>
    </aside>
  );
}
