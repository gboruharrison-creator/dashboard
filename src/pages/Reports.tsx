import { useState } from 'react';
import { useThemeStore } from '../store/themeStore';
import { useDashboardStore } from '../store/dashboardStore';
import { generateAIReport } from '../utils/anthropic';
import { Report } from '../types';
import toast from 'react-hot-toast';

export default function Reports() {
  const { isDark } = useThemeStore();
  const { dateRange, reports, addReport } = useDashboardStore();
  const [generating, setGenerating] = useState(false);
  const [activeReport, setActiveReport] = useState<Report | null>(null);

  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.5)' : '#64748B';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const inputBg = isDark ? '#0F172A' : '#F8FAFC';
  const inputBorder = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const content = await generateAIReport(dateRange);
      const report: Report = {
        id: Date.now().toString(),
        title: 'Business Intelligence Report — ' + dateRange,
        content,
        generatedAt: new Date().toLocaleString(),
        dateRange,
      };
      addReport(report);
      setActiveReport(report);
      toast.success('Report generated successfully!');
    } catch {
      toast.error('Failed to generate report. Check your API key.');
    } finally {
      setGenerating(false);
    }
  };

  const handleExport = (report: Report) => {
    const blob = new Blob([report.title + '\n' + report.generatedAt + '\n\n' + report.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-report-' + report.id + '.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report exported!');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* Header */}
      <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ color: textColor, fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px' }}>
              AI Business Intelligence Reports
            </h2>
            <p style={{ color: mutedColor, fontSize: '0.9rem', maxWidth: '540px', lineHeight: 1.6 }}>
              Claude AI analyses your complete business data and generates a professional intelligence report — revenue trends, churn analysis, traffic insights, and actionable recommendations.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={generating}
            style={{
              backgroundColor: generating ? 'rgba(99,102,241,0.5)' : '#6366F1',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 24px',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: generating ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            {generating ? (
              <>
                <span style={{
                  width: '16px', height: '16px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 0.8s linear infinite',
                }} />
                Generating...
              </>
            ) : (
              <>🤖 Generate AI Report</>
            )}
          </button>
        </div>

        <div style={{
          display: 'flex',
          gap: '16px',
          marginTop: '24px',
          padding: '16px',
          backgroundColor: isDark ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.05)',
          borderRadius: '12px',
          border: '1px solid rgba(99,102,241,0.15)',
          flexWrap: 'wrap',
        }}>
          {[
            { icon: '💰', label: 'Revenue data', desc: '12 months MRR trends' },
            { icon: '👥', label: 'User analytics', desc: '2,847 users analysed' },
            { icon: '📈', label: 'Traffic insights', desc: '2.18M page views' },
            { icon: '🎯', label: 'Conversion data', desc: 'Full funnel analysis' },
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
              <span style={{ fontSize: '1.3rem' }}>{item.icon}</span>
              <div>
                <p style={{ color: textColor, fontSize: '0.85rem', fontWeight: 500, margin: 0 }}>{item.label}</p>
                <p style={{ color: mutedColor, fontSize: '0.75rem', margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: activeReport ? '1fr 1.6fr' : '1fr', gap: '16px' }}>

        {/* Reports History */}
        <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '24px' }}>
          <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>
            Generated Reports ({reports.length})
          </h3>
          {reports.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <p style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📄</p>
              <p style={{ color: textColor, fontWeight: 500, marginBottom: '6px' }}>No reports yet</p>
              <p style={{ color: mutedColor, fontSize: '0.85rem' }}>Click "Generate AI Report" to create your first business intelligence report</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {reports.map((report) => (
                <div
                  key={report.id}
                  onClick={() => setActiveReport(report)}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    border: '1px solid ' + (activeReport?.id === report.id ? 'rgba(99,102,241,0.5)' : inputBorder),
                    backgroundColor: activeReport?.id === report.id ? 'rgba(99,102,241,0.08)' : inputBg,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ color: textColor, fontSize: '0.85rem', fontWeight: 600, margin: '0 0 3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {report.title}
                      </p>
                      <p style={{ color: mutedColor, fontSize: '0.75rem', margin: 0 }}>{report.generatedAt}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleExport(report); }}
                      style={{
                        backgroundColor: 'transparent',
                        border: '1px solid ' + inputBorder,
                        borderRadius: '8px',
                        padding: '4px 10px',
                        color: mutedColor,
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = textColor; e.currentTarget.style.borderColor = textColor; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = mutedColor; e.currentTarget.style.borderColor = inputBorder; }}
                    >
                      Export
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Report View */}
        {activeReport && (
          <div style={{ backgroundColor: cardBg, border: '1px solid ' + cardBorder, borderRadius: '16px', padding: '28px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', gap: '12px' }}>
              <div>
                <h3 style={{ color: textColor, fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>{activeReport.title}</h3>
                <p style={{ color: mutedColor, fontSize: '0.8rem' }}>Generated {activeReport.generatedAt}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleExport(activeReport)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid ' + inputBorder,
                    borderRadius: '10px',
                    padding: '8px 14px',
                    color: mutedColor,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  ⬇ Export
                </button>
                <button
                  onClick={() => setActiveReport(null)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid ' + inputBorder,
                    borderRadius: '10px',
                    padding: '8px 14px',
                    color: mutedColor,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                  }}
                >
                  ✕ Close
                </button>
              </div>
            </div>
            <div style={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : '#F8FAFC',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid ' + inputBorder,
              maxHeight: '520px',
              overflowY: 'auto',
            }}>
              <pre style={{
                color: textColor,
                fontSize: '0.875rem',
                lineHeight: 1.8,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                fontFamily: 'Inter, sans-serif',
                margin: 0,
              }}>
                {activeReport.content}
              </pre>
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}