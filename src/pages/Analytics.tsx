import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import { useThemeStore } from '../store/themeStore';
import { trafficData, deviceData, topReferrers, funnelData } from '../data/mockData';
import { MetricCardData } from '../types';

const metrics: MetricCardData[] = [
  { title: 'Total Page Views', value: '2.18M', change: 18.4, changeLabel: 'vs last year', icon: '👁️', color: 'primary' },
  { title: 'Avg Session Duration', value: '4m 32s', change: 8.1, changeLabel: 'vs last month', icon: '⏱️', color: 'success' },
  { title: 'Bounce Rate', value: '38.2%', change: -4.3, changeLabel: 'vs last month', icon: '↩️', color: 'warning' },
  { title: 'Conversion Rate', value: '1.1%', change: 0.3, changeLabel: 'vs last month', icon: '🎯', color: 'success' },
];

const referrerColumns = [
  { key: 'source', label: 'Source', sortable: true },
  { key: 'visits', label: 'Visits', sortable: true, render: (v: unknown) => Number(v).toLocaleString() },
  {
    key: 'conversion', label: 'Conversion', sortable: true,
    render: (v: unknown) => (
      <span style={{ color: '#10B981', fontWeight: 600 }}>{String(v)}</span>
    )
  },
];

export default function Analytics() {
  const { isDark } = useThemeStore();
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';
  const cellBg = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {metrics.map((m) => <MetricCard key={m.title} data={m} isDark={isDark} />)}
      </div>

      {/* Traffic Area Chart */}
      <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Traffic Overview</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Page views, sessions, and unique visitors over 12 months</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={trafficData}>
            <defs>
              <linearGradient id="pgViews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="sessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="date" tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => (v / 1000).toFixed(0) + 'k'} />
            <Tooltip
              contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }}
              formatter={(v) => [Number(v).toLocaleString()]}
            />
            <Area type="monotone" dataKey="pageViews" stroke="#6366F1" strokeWidth={2} fill="url(#pgViews)" name="Page Views" />
            <Area type="monotone" dataKey="sessions" stroke="#10B981" strokeWidth={2} fill="url(#sessions)" name="Sessions" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Device Breakdown + Funnel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Device Breakdown</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Traffic by device type</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={deviceData} cx="50%" cy="50%" outerRadius={75} paddingAngle={3} dataKey="value">
                {deviceData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }} formatter={(v) => [Number(v) + '%']} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '8px' }}>
            {deviceData.map((d) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: d.color }} />
                <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{d.name} {d.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Conversion Funnel</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Visitor to customer journey</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {funnelData.map((stage, i) => (
              <div key={stage.stage}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: textColor, fontSize: '0.85rem' }}>{stage.stage}</span>
                  <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{stage.value.toLocaleString()}</span>
                </div>
                <div style={{ height: '8px', backgroundColor: cellBg, borderRadius: '100px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: stage.percentage + '%',
                    backgroundColor: ['#6366F1', '#818CF8', '#10B981', '#F59E0B', '#EF4444'][i],
                    borderRadius: '100px',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Referrers */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Top Referrers</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Traffic sources by visit volume and conversion</p>
        </div>
        <DataTable columns={referrerColumns as never} data={topReferrers as never} />
      </div>
    </div>
  );
}