import { create } from 'zustand';
import { Report } from '../types';

interface DashboardStore {
  sidebarCollapsed: boolean;
  dateRange: string;
  reports: Report[];
  toggleSidebar: () => void;
  setDateRange: (range: string) => void;
  addReport: (report: Report) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  sidebarCollapsed: false,
  dateRange: 'Last 12 months',
  reports: [],
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setDateRange: (range) => set({ dateRange: range }),
  addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
}));