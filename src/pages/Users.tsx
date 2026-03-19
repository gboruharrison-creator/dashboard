import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import { useThemeStore } from '../store/themeStore';
import { users, trafficData, channelData, cohortData } from '../data/mockData';
import { MetricCardData, User } from '../types';

const metrics: MetricCardData[] = [
  { title: 'Total Users', value: '2,847', change: 12.4, changeLabel: 'vs last month', icon: '👥', color: 'primary' },
  { title: 'Active Users', value: '2,180', change: 8.2, changeLabel: 'vs last month', icon: '✅', color: 'success' },
  { title: 'Trial Users', value: '420', change: 24.1, changeLabel: 'vs last month', icon: '🔬', color: 'warning' },
  { title: 'Churned Users', value: '247', change: -6.4, changeLabel: 'vs last month', icon: '❌', color: 'danger' },
];

const churnRiskColor: Record<string, string> = {
  Low: '#10B981',
  Medium: '#F59E0B',
  High: '#EF4444',
};

const statusColor: Record<string, string> = {
  Active: '#10B981',
  Trial: '#F59E0B',
  Churned: '#EF4444',
};

export default function Users() {
  const { isDark } = useThemeStore();
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';
  const cellBg = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)';

  const userColumns = [
    {
      key: 'name', label: 'User', sortable: true,
      render: (_: unknown, row: Record<string, unknown>) => {
        const user = row as unknown as User;
        const initials = user.name.split(' ').map((n: string) => n[0]).join('');
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              backgroundColor: '#6366F1', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
            }}>{initials}</div>
            <div>
              <p style={{ color: textColor, fontSize: '0.875rem', fontWeight: 500, margin: 0 }}>{user.name}</p>
              <p style={{ color: mutedColor, fontSize: '0.75rem', margin: 0 }}>{user.email}</p>
            </div>
          </div>
        );
      }
    },
    {
      key: 'plan', label: 'Plan', sortable: true,
      render: (v: unknown) => (
        <span style={{
          backgroundColor: v === 'Enterprise' ? 'rgba(245,158,11,0.15)' : v === 'Pro' ? 'rgba(99,102,241,0.15)' : 'rgba(100,116,139,0.15)',
          color: v === 'Enterprise' ? '#F59E0B' : v === 'Pro' ? '#6366F1' : mutedColor,
          padding: '3px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600,
        }}>{String(v)}</span>
      )
    },
    {
      key: 'status', label: 'Status', sortable: true,
      render: (v: unknown) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: statusColor[String(v)], fontSize: '0.875rem', fontWeight: 500 }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: statusColor[String(v)], display: 'inline-block' }} />
          {String(v)}
        </span>
      )
    },
    { key: 'mrr', label: 'MRR', sortable: true, render: (v: unknown) => '$' + Number(v).toLocaleString() },
    { key: 'joinedDate', label: 'Joined', sortable: true },
    {
      key: 'churnRisk', label: 'Churn Risk', sortable: true,
      render: (v: unknown) => (
        <span style={{
          backgroundColor: churnRiskColor[String(v)] + '20',
          color: churnRiskColor[String(v)],
          padding: '3px 10px', borderRadius: '100px', fontSize: '0.75rem', fontWeight: 600,
        }}>{String(v)}</span>
      )
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {metrics.map((m) => <MetricCard key={m.title} data={m} isDark={isDark} />)}
      </div>

      {/* User Growth + Acquisition */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>User Growth</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Monthly unique visitors and sessions</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="date" tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => (v / 1000).toFixed(0) + 'k'} />
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }} formatter={(v) => [Number(v).toLocaleString()]} />
              <Line type="monotone" dataKey="uniqueVisitors" stroke="#6366F1" strokeWidth={2.5} dot={false} name="Unique Visitors" />
              <Line type="monotone" dataKey="sessions" stroke="#10B981" strokeWidth={2} dot={false} strokeDasharray="4 4" name="Sessions" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Acquisition</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Users by source channel</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            {channelData.map((ch) => (
              <div key={ch.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: textColor, fontSize: '0.85rem' }}>{ch.name}</span>
                  <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{ch.value}%</span>
                </div>
                <div style={{ height: '6px', backgroundColor: cellBg, borderRadius: '100px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: ch.value + '%', backgroundColor: ch.color, borderRadius: '100px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cohort Retention Heatmap */}
      <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Cohort Retention</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>% of users retained by cohort month</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '4px' }}>
            <thead>
              <tr>
                <th style={{ color: mutedColor, fontSize: '0.75rem', padding: '4px 8px', textAlign: 'left', fontWeight: 600 }}>Cohort</th>
                {['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6'].map((m) => (
                  <th key={m} style={{ color: mutedColor, fontSize: '0.75rem', padding: '4px 8px', textAlign: 'center', fontWeight: 600 }}>{m}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohortData.map((row) => (
                <tr key={row.cohort}>
                  <td style={{ color: textColor, fontSize: '0.8rem', fontWeight: 600, padding: '4px 8px' }}>{row.cohort}</td>
                  {[row.month1, row.month2, row.month3, row.month4, row.month5, row.month6].map((val, i) => (
                    <td key={i} style={{ padding: '4px' }}>
                      {val > 0 ? (
                        <div style={{
                          backgroundColor: val > 80 ? '#10B981' : val > 70 ? '#6366F1' : val > 60 ? '#F59E0B' : '#EF4444',
                          opacity: val / 100 + 0.2,
                          borderRadius: '8px',
                          padding: '8px',
                          textAlign: 'center',
                          color: 'white',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                        }}>{val}%</div>
                      ) : (
                        <div style={{ backgroundColor: cellBg, borderRadius: '8px', padding: '8px', textAlign: 'center', color: mutedColor, fontSize: '0.75rem' }}>—</div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Users Table */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>All Users</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Search, sort, and filter your user base</p>
        </div>
        <DataTable
          columns={userColumns as never}
          data={users as never}
          searchable
          searchPlaceholder="Search users..."
        />
      </div>
    </div>
  );
}