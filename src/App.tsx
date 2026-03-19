import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Overview from './pages/Overview';
import Revenue from './pages/Revenue';
import Users from './pages/Users';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import { useThemeStore } from './store/themeStore';
import { useDashboardStore } from './store/dashboardStore';

export default function App() {
  const { isDark } = useThemeStore();
  const { sidebarCollapsed } = useDashboardStore();

  return (
    <BrowserRouter>
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
        color: isDark ? '#F1F5F9' : '#0F172A',
        transition: 'all 0.2s',
        fontFamily: 'Inter, sans-serif',
      }}>
        <Sidebar />
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          marginLeft: sidebarCollapsed ? '72px' : '240px',
          transition: 'margin-left 0.3s',
          minWidth: 0,
          minHeight: '100vh',
        }}>
          <TopBar />
          <main style={{
            flex: 1,
            padding: '24px',
            backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
            transition: 'background-color 0.2s',
          }}>
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/revenue" element={<Revenue />} />
              <Route path="/users" element={<Users />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}