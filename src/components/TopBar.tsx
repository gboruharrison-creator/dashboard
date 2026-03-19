import { useLocation } from 'react-router-dom';
import { useThemeStore } from '../store/themeStore';
import { useDashboardStore } from '../store/dashboardStore';

const pageTitles: Record<string, { title: string; desc: string }> = {
  '/': { title: 'Overview', desc: 'Welcome back, Harrison' },
  '/revenue': { title: 'Revenue', desc: 'MRR, ARR and billing metrics' },
  '/users': { title: 'Users', desc: 'User management and retention' },
  '/analytics': { title: 'Analytics', desc: 'Traffic and conversion data' },
  '/reports': { title: 'Reports', desc: 'AI-generated business intelligence' },
};

const dateRanges = ['Last 7 days', 'Last 30 days', 'Last 3 months', 'Last 12 months'];

export default function TopBar() {
  const { isDark, toggleTheme } = useThemeStore();
  const { dateRange, setDateRange } = useDashboardStore();
  const { pathname } = useLocation();
  const page = pageTitles[pathname] || pageTitles['/'];

  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
  const bgColor = isDark ? '#1E293B' : '#FFFFFF';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const selectBg = isDark ? '#0F172A' : '#F8FAFC';
  const selectBorder = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  return (
    <div style={{
      backgroundColor: bgColor,
      borderBottom: '1px solid ' + borderColor,
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      transition: 'all 0.2s',
    }}>
      <div>
        <h1 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>{page.title}</h1>
        <p style={{ fontSize: '0.8rem', color: mutedColor, margin: 0 }}>{page.desc}</p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          style={{
            backgroundColor: selectBg,
            border: '1px solid ' + selectBorder,
            borderRadius: '8px',
            padding: '6px 12px',
            fontSize: '0.8rem',
            color: isDark ? '#F1F5F9' : '#0F172A',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          {dateRanges.map((r) => (
            <option key={r} value={r} style={{ backgroundColor: selectBg }}>{r}</option>
          ))}
        </select>

        <button
          onClick={toggleTheme}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            border: '1px solid ' + selectBorder,
            backgroundColor: selectBg,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1rem',
            transition: 'all 0.2s',
          }}
          title="Toggle dark mode"
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          border: '1px solid ' + selectBorder,
          backgroundColor: selectBg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1rem',
          cursor: 'pointer',
        }}>
          🔔
        </div>
      </div>
    </div>
  );
}