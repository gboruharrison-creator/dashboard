import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import DataTable from '../components/DataTable';
import { useThemeStore } from '../store/themeStore';
import { revenueData, planData, activityFeed, topPages, funnelData } from '../data/mockData';
import { MetricCardData } from '../types';

const metrics: MetricCardData[] = [
  { title: 'Monthly Recurring Revenue', value: '$104,200', change: 8.1, changeLabel: 'vs last month', icon: '💰', color: 'primary' },
  { title: 'Active Users', value: '2,847', change: 12.4, changeLabel: 'vs last month', icon: '👥', color: 'success' },
  { title: 'Churn Rate', value: '2.4%', change: -0.3, changeLabel: 'vs last month', icon: '📉', color: 'warning' },
  { title: 'Net Promoter Score', value: '68', change: 4.2, changeLabel: 'vs last quarter', icon: '⭐', color: 'success' },
];

const activityColors: Record<string, string> = {
  signup: '#10B981',
  upgrade: '#6366F1',
  churn: '#EF4444',
};

export default function Overview() {
  const { isDark } = useThemeStore();

  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const tooltipBg = isDark ? '#1E293B' : '#FFFFFF';

  const topPagesColumns = [
    { key: 'page', label: 'Page', sortable: true },
    { key: 'views', label: 'Views', sortable: true, render: (v: unknown) => Number(v).toLocaleString() },
    { key: 'sessions', label: 'Sessions', sortable: true, render: (v: unknown) => Number(v).toLocaleString() },
    { key: 'bounce', label: 'Bounce Rate' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {metrics.map((metric) => (
          <MetricCard key={metric.title} data={metric} isDark={isDark} />
        ))}
      </div>

      {/* Revenue Chart + Funnel */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>

        {/* Revenue Line Chart */}
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Revenue Growth</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>MRR trend over the last 12 months</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="month" tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: mutedColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => '$' + (v / 1000).toFixed(0) + 'k'} />
              <Tooltip
                contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }}
                formatter={(value) => ['$' + Number(value).toLocaleString(), 'MRR']}
              />
              <Line type="monotone" dataKey="mrr" stroke="#6366F1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#6366F1' }} />
              <Line type="monotone" dataKey="newRevenue" stroke="#10B981" strokeWidth={2} dot={false} strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '2px', backgroundColor: '#6366F1', borderRadius: '2px' }} />
              <span style={{ color: mutedColor, fontSize: '0.75rem' }}>MRR</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '12px', height: '2px', backgroundColor: '#10B981', borderRadius: '2px', borderTop: '2px dashed #10B981' }} />
              <span style={{ color: mutedColor, fontSize: '0.75rem' }}>New Revenue</span>
            </div>
          </div>
        </div>

        {/* Plan Breakdown Donut */}
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Plan Breakdown</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Users by subscription tier</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={planData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {planData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: tooltipBg, border: '1px solid ' + cardBorder, borderRadius: '10px', color: textColor }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            {planData.map((plan) => (
              <div key={plan.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: plan.color }} />
                  <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{plan.name}</span>
                </div>
                <span style={{ color: textColor, fontSize: '0.8rem', fontWeight: 600 }}>{plan.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Funnel + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Conversion Funnel */}
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Conversion Funnel</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Visitor to paid customer journey</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {funnelData.map((stage, i) => (
              <div key={stage.stage}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: textColor, fontSize: '0.85rem', fontWeight: 500 }}>{stage.stage}</span>
                  <span style={{ color: mutedColor, fontSize: '0.8rem' }}>{stage.value.toLocaleString()} ({stage.percentage}%)</span>
                </div>
                <div style={{ height: '8px', backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9', borderRadius: '100px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: stage.percentage + '%',
                    backgroundColor: ['#6366F1', '#818CF8', '#10B981', '#F59E0B', '#EF4444'][i],
                    borderRadius: '100px',
                    transition: 'width 0.8s ease',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Recent Activity</h3>
            <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Latest user events</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {activityFeed.map((item) => (
              <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: activityColors[item.type] + '20',
                  border: '1px solid ' + activityColors[item.type] + '40',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: activityColors[item.type],
                  fontWeight: 700,
                  fontSize: '0.7rem',
                  flexShrink: 0,
                }}>
                  {item.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: textColor, fontSize: '0.85rem', margin: 0 }}>
                    <strong>{item.user}</strong> {item.action}
                  </p>
                  <p style={{ color: mutedColor, fontSize: '0.75rem', margin: '2px 0 0' }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages Table */}
      <div>
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Top Pages</h3>
          <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Most visited pages this period</p>
        </div>
        <DataTable
          columns={topPagesColumns as never}
          data={topPages as never}
          maxRows={5}
        />
      </div>

    </div>
  );
}