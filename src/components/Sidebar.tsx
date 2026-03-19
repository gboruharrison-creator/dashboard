import { Link, useLocation } from 'react-router-dom';
import { useDashboardStore } from '../store/dashboardStore';
import DeveloperCard from './DeveloperCard';

const bg = '#1E293B';

const navItems = [
  { icon: '📊', label: 'Overview', to: '/' },
  { icon: '💰', label: 'Revenue', to: '/revenue' },
  { icon: '👥', label: 'Users', to: '/users' },
  { icon: '📈', label: 'Analytics', to: '/analytics' },
  { icon: '📄', label: 'Reports', to: '/reports' },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useDashboardStore();
  const { pathname } = useLocation();

  const width = sidebarCollapsed ? '72px' : '240px';

  return (
    <div style={{
      width,
      minWidth: width,
      height: '100vh',
      backgroundColor: bg,
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 40,
      transition: 'width 0.3s',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: sidebarCollapsed ? 'center' : 'space-between',
        padding: sidebarCollapsed ? '0' : '0 16px 0 20px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
      }}>
        {!sidebarCollapsed && (
          <span style={{ color: '#F1F5F9', fontWeight: 700, fontSize: '1rem', whiteSpace: 'nowrap' }}>
            SaaS Dashboard
          </span>
        )}
        <button
          onClick={toggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '4px',
            borderRadius: '6px',
          }}
        >
          {sidebarCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {navItems.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              title={sidebarCollapsed ? item.label : undefined}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: sidebarCollapsed ? '10px 0' : '10px 12px',
                justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
                borderRadius: '10px',
                textDecoration: 'none',
                backgroundColor: active ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: active ? '#818CF8' : 'rgba(255,255,255,0.6)',
                fontWeight: active ? 600 : 400,
                fontSize: '0.9rem',
                transition: 'all 0.15s',
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{item.icon}</span>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div style={{
        padding: sidebarCollapsed ? '12px 0' : '12px 16px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}>
        {!sidebarCollapsed && <DeveloperCard />}
      </div>
    </div>
  );
}
