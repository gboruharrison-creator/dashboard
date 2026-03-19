export interface MetricCardData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: 'primary' | 'success' | 'warning' | 'danger';
}

export interface User {
  id: number;
  name: string;
  email: string;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  status: 'Active' | 'Churned' | 'Trial';
  mrr: number;
  joinedDate: string;
  churnRisk: 'Low' | 'Medium' | 'High';
}

export interface RevenueData {
  month: string;
  mrr: number;
  arr: number;
  newRevenue: number;
  churnedRevenue: number;
}

export interface TrafficData {
  date: string;
  pageViews: number;
  sessions: number;
  uniqueVisitors: number;
}

export interface FunnelData {
  stage: string;
  value: number;
  percentage: number;
}

export interface Report {
  id: string;
  title: string;
  content: string;
  generatedAt: string;
  dateRange: string;
}