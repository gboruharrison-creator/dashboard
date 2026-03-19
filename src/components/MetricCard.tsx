import { MetricCardData } from '../types';

interface MetricCardProps {
  data: MetricCardData;
  isDark: boolean;
}

const colorMap = {
  primary: { bg: 'rgba(99,102,241,0.1)', text: '#6366F1', border: 'rgba(99,102,241,0.2)' },
  success: { bg: 'rgba(16,185,129,0.1)', text: '#10B981', border: 'rgba(16,185,129,0.2)' },
  warning: { bg: 'rgba(245,158,11,0.1)', text: '#F59E0B', border: 'rgba(245,158,11,0.2)' },
  danger: { bg: 'rgba(239,68,68,0.1)', text: '#EF4444', border: 'rgba(239,68,68,0.2)' },
};

export default function MetricCard({ data, isDark }: MetricCardProps) {
  const color = colorMap[data.color];
  const isPositive = data.change >= 0;
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';

  return (
    <div style={{
      backgroundColor: cardBg,
      border: '1px solid ' + cardBorder,
      borderRadius: '16px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      transition: 'all 0.2s',
      cursor: 'default',
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = isDark
          ? '0 4px 24px rgba(0,0,0,0.3)'
          : '0 4px 24px rgba(0,0,0,0.08)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ color: mutedColor, fontSize: '0.8rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
            {data.title}
          </p>
          <p style={{ color: textColor, fontSize: '1.8rem', fontWeight: 700, lineHeight: 1 }}>
            {data.value}
          </p>
        </div>
        <div style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          backgroundColor: color.bg,
          border: '1px solid ' + color.border,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.3rem',
        }}>
          {data.icon}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px',
          backgroundColor: isPositive ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
          color: isPositive ? '#10B981' : '#EF4444',
          fontSize: '0.75rem',
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: '100px',
        }}>
          {isPositive ? '↑' : '↓'} {Math.abs(data.change)}%
        </span>
        <span style={{ color: mutedColor, fontSize: '0.75rem' }}>{data.changeLabel}</span>
      </div>
    </div>
  );
}