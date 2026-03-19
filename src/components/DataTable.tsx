import { useState } from 'react';
import { useThemeStore } from '../store/themeStore';

interface Column {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: Record<string, unknown>[];
  searchable?: boolean;
  searchPlaceholder?: string;
  maxRows?: number;
}

export default function DataTable({ columns, data, searchable = false, searchPlaceholder = 'Search...', maxRows }: DataTableProps) {
  const { isDark } = useThemeStore();
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const headerBg = isDark ? 'rgba(255,255,255,0.03)' : '#F8FAFC';
  const rowBorder = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const mutedColor = isDark ? 'rgba(255,255,255,0.4)' : '#94A3B8';
  const textColor = isDark ? '#F1F5F9' : '#0F172A';
  const inputBg = isDark ? '#0F172A' : '#F8FAFC';
  const inputBorder = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';

  const filtered = data.filter((row) => {
    if (!search) return true;
    return Object.values(row).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase())
    );
  });

  const sorted = sortKey
    ? [...filtered].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (aVal === undefined || bVal === undefined) return 0;
        const comparison = String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
        return sortDir === 'asc' ? comparison : -comparison;
      })
    : filtered;

  const displayed = maxRows ? sorted.slice(0, maxRows) : sorted;

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <div style={{
      backgroundColor: cardBg,
      border: '1px solid ' + cardBorder,
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {searchable && (
        <div style={{ padding: '16px 20px', borderBottom: '1px solid ' + rowBorder }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            style={{
              backgroundColor: inputBg,
              border: '1px solid ' + inputBorder,
              borderRadius: '8px',
              padding: '8px 14px',
              fontSize: '0.875rem',
              color: textColor,
              outline: 'none',
              width: '280px',
              maxWidth: '100%',
            }}
          />
        </div>
      )}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: headerBg }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => col.sortable && handleSort(col.key)}
                  style={{
                    padding: '12px 20px',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: mutedColor,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    cursor: col.sortable ? 'pointer' : 'default',
                    whiteSpace: 'nowrap',
                    userSelect: 'none',
                  }}
                >
                  {col.label}
                  {col.sortable && sortKey === col.key && (
                    <span style={{ marginLeft: '4px' }}>{sortDir === 'asc' ? '↑' : '↓'}</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayed.map((row, i) => (
              <tr
                key={i}
                style={{ borderTop: '1px solid ' + rowBorder, transition: 'background 0.15s' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.01)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {columns.map((col) => (
                  <td key={col.key} style={{ padding: '14px 20px', fontSize: '0.875rem', color: textColor, whiteSpace: 'nowrap' }}>
                    {col.render
                      ? col.render(row[col.key], row)
                      : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
            {displayed.length === 0 && (
              <tr>
                <td colSpan={columns.length} style={{ padding: '40px', textAlign: 'center', color: mutedColor, fontSize: '0.875rem' }}>
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {maxRows && sorted.length > maxRows && (
        <div style={{ padding: '12px 20px', borderTop: '1px solid ' + rowBorder, textAlign: 'center' }}>
          <span style={{ color: mutedColor, fontSize: '0.8rem' }}>
            Showing {maxRows} of {sorted.length} results
          </span>
        </div>
      )}
    </div>
  );
}