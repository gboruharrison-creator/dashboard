import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import { useThemeStore } from '../store/themeStore';
import { revenueData, planData, revenueByCountry } from '../data/mockData';
import { MetricCardData } from '../types';

const metrics: MetricCardData[] = [
  { title: 'Current MRR', value: '$104,200', change: 8.1, changeLabel: 'vs last month', icon: '💰', color: 'primary' },
  { title: 'Annual Run Rate', value: '$1.25M', change: 23.4, changeLabel: 'vs last year', icon: '📈', color: 'success' },
  { title: 'Avg Revenue / User', value: '$87', change: 3.2, changeLabel: 'vs last month', icon: '👤', color: 'primary' },
  { title: 'Churned Revenue', value: '$2,200', change: -12.4, changeLabel: 'vs last month', icon: '📉', color: 'danger' },
];

const countryColumns = [
  { key: 'country', label: 'Country', sortable: true },
  { key: 'revenue', label: 'Revenue', sortable: true, render: (v: unknown) => '$' + Number(v).toLocaleString() },
  { key: 'users', label: 'Users', sortable: true, render: (v: unknown) => Number(v).toLocaleString() },
  { key: 'growth', label: 'Growth', render: (v: unknown) => (
    <span style={{ color: String(v).startsWith('+') ? '#10B981' : '#EF4444', fontWeight: 600 }}>{String(v)}</span>
  )},
];

export default function Revenue() {
  const { isDark } = useThemeStore();
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {metrics.map((m) => <MetricCard key={m.title} data={m} isDark={isDark} />)}
      </div>

      {/* MRR Bar Chart */}
      <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Monthly Revenue Breakdown</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>New revenue vs churned revenue per month</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={revenueData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => '$' + (v / 1000).toFixed(0) + 'k'} />
            <Tooltip
              contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }}
              formatter={(value, name) => ['$' + Number(value).toLocaleString(), name === 'newRevenue' ? 'New Revenue' : 'Churned']}
            />
            <Bar dataKey="newRevenue" fill="#6366F1" radius={[4, 4, 0, 0]} name="newRevenue" />
            <Bar dataKey="churnedRevenue" fill="#EF4444" radius={[4, 4, 0, 0]} name="churnedRevenue" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* MRR Growth + Plan Donut */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>MRR Growth Trend</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Cumulative monthly recurring revenue</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => '$' + (v / 1000).toFixed(0) + 'k'} />
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }} formatter={(v) => ['$' + Number(v).toLocaleString(), 'MRR']} />
              <Line type="monotone" dataKey="mrr" stroke="#10B981" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Revenue by Plan</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Distribution across tiers</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={planData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {planData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {planData.map((p) => (
              <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: p.color }} />
                  <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{p.name}</span>
                </div>
                <span style={{ color: textColor, fontSize: '0.8rem', fontWeight: 600 }}>{p.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue by Country */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Revenue by Country</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Top markets by revenue contribution</p>
        </div>
        <DataTable columns={countryColumns as never} data={revenueByCountry as never} />
      </div>
    </div>
  );
}