import { User, RevenueData, TrafficData, FunnelData } from '../types';

export const revenueData: RevenueData[] = [
  { month: 'Jan', mrr: 42000, arr: 504000, newRevenue: 8200, churnedRevenue: 1200 },
  { month: 'Feb', mrr: 47500, arr: 570000, newRevenue: 7800, churnedRevenue: 2300 },
  { month: 'Mar', mrr: 51200, arr: 614400, newRevenue: 9100, churnedRevenue: 1800 },
  { month: 'Apr', mrr: 55800, arr: 669600, newRevenue: 8400, churnedRevenue: 900 },
  { month: 'May', mrr: 61200, arr: 734400, newRevenue: 10200, churnedRevenue: 1500 },
  { month: 'Jun', mrr: 67400, arr: 808800, newRevenue: 11800, churnedRevenue: 2100 },
  { month: 'Jul', mrr: 72100, arr: 865200, newRevenue: 9300, churnedRevenue: 1600 },
  { month: 'Aug', mrr: 78600, arr: 943200, newRevenue: 12400, churnedRevenue: 1900 },
  { month: 'Sep', mrr: 84200, arr: 1010400, newRevenue: 11200, churnedRevenue: 2400 },
  { month: 'Oct', mrr: 89700, arr: 1076400, newRevenue: 10800, churnedRevenue: 1300 },
  { month: 'Nov', mrr: 96400, arr: 1156800, newRevenue: 13200, churnedRevenue: 1700 },
  { month: 'Dec', mrr: 104200, arr: 1250400, newRevenue: 14600, churnedRevenue: 2200 },
];

export const trafficData: TrafficData[] = [
  { date: 'Jan', pageViews: 124000, sessions: 48000, uniqueVisitors: 32000 },
  { date: 'Feb', pageViews: 138000, sessions: 52000, uniqueVisitors: 35000 },
  { date: 'Mar', pageViews: 152000, sessions: 58000, uniqueVisitors: 39000 },
  { date: 'Apr', pageViews: 143000, sessions: 54000, uniqueVisitors: 36000 },
  { date: 'May', pageViews: 168000, sessions: 63000, uniqueVisitors: 42000 },
  { date: 'Jun', pageViews: 182000, sessions: 69000, uniqueVisitors: 46000 },
  { date: 'Jul', pageViews: 174000, sessions: 66000, uniqueVisitors: 44000 },
  { date: 'Aug', pageViews: 196000, sessions: 74000, uniqueVisitors: 49000 },
  { date: 'Sep', pageViews: 214000, sessions: 81000, uniqueVisitors: 54000 },
  { date: 'Oct', pageViews: 228000, sessions: 86000, uniqueVisitors: 57000 },
  { date: 'Nov', pageViews: 241000, sessions: 91000, uniqueVisitors: 61000 },
  { date: 'Dec', pageViews: 258000, sessions: 97000, uniqueVisitors: 65000 },
];

export const funnelData: FunnelData[] = [
  { stage: 'Visitors', value: 258000, percentage: 100 },
  { stage: 'Sign-ups', value: 12400, percentage: 4.8 },
  { stage: 'Trial', value: 6200, percentage: 2.4 },
  { stage: 'Paid', value: 2840, percentage: 1.1 },
  { stage: 'Retained', value: 2180, percentage: 0.84 },
];

export const planData = [
  { name: 'Starter', value: 1240, color: '#6366F1' },
  { name: 'Pro', value: 890, color: '#10B981' },
  { name: 'Enterprise', value: 340, color: '#F59E0B' },
];

export const deviceData = [
  { name: 'Desktop', value: 54, color: '#6366F1' },
  { name: 'Mobile', value: 36, color: '#10B981' },
  { name: 'Tablet', value: 10, color: '#F59E0B' },
];

export const channelData = [
  { name: 'Organic Search', value: 42, color: '#6366F1' },
  { name: 'Direct', value: 28, color: '#10B981' },
  { name: 'Referral', value: 18, color: '#F59E0B' },
  { name: 'Social', value: 12, color: '#EF4444' },
];

export const topPages = [
  { page: '/dashboard', views: 48200, sessions: 18400, bounce: '24%' },
  { page: '/pricing', views: 32100, sessions: 12800, bounce: '38%' },
  { page: '/features', views: 28400, sessions: 10900, bounce: '41%' },
  { page: '/blog/saas-metrics', views: 21600, sessions: 8200, bounce: '52%' },
  { page: '/signup', views: 18900, sessions: 7400, bounce: '31%' },
];

export const topReferrers = [
  { source: 'google.com', visits: 84200, conversion: '3.2%' },
  { source: 'github.com', visits: 21400, conversion: '8.4%' },
  { source: 'twitter.com', visits: 18600, conversion: '2.1%' },
  { source: 'producthunt.com', visits: 14200, conversion: '6.8%' },
  { source: 'hackernews.com', visits: 11800, conversion: '5.2%' },
];

export const revenueByCountry = [
  { country: 'United States', revenue: 48200, users: 1240, growth: '+18%' },
  { country: 'United Kingdom', revenue: 18400, users: 480, growth: '+24%' },
  { country: 'Germany', revenue: 12800, users: 320, growth: '+31%' },
  { country: 'Canada', revenue: 9600, users: 248, growth: '+15%' },
  { country: 'Australia', revenue: 7200, users: 184, growth: '+22%' },
  { country: 'France', revenue: 6400, users: 162, growth: '+19%' },
];

export const activityFeed = [
  { id: 1, type: 'signup', user: 'Sarah Chen', action: 'signed up for Pro plan', time: '2 min ago', avatar: 'SC' },
  { id: 2, type: 'upgrade', user: 'Marcus Webb', action: 'upgraded from Starter to Enterprise', time: '14 min ago', avatar: 'MW' },
  { id: 3, type: 'churn', user: 'Priya Patel', action: 'cancelled their subscription', time: '38 min ago', avatar: 'PP' },
  { id: 4, type: 'signup', user: 'James Okafor', action: 'started a free trial', time: '1 hr ago', avatar: 'JO' },
  { id: 5, type: 'upgrade', user: 'Emma Silva', action: 'upgraded from Starter to Pro', time: '2 hr ago', avatar: 'ES' },
  { id: 6, type: 'signup', user: 'Liu Wei', action: 'signed up for Starter plan', time: '3 hr ago', avatar: 'LW' },
];

export const users: User[] = [
  { id: 1, name: 'Sarah Chen', email: 'sarah@techcorp.com', plan: 'Enterprise', status: 'Active', mrr: 499, joinedDate: '2024-01-15', churnRisk: 'Low' },
  { id: 2, name: 'Marcus Webb', email: 'marcus@startupx.io', plan: 'Pro', status: 'Active', mrr: 99, joinedDate: '2024-02-08', churnRisk: 'Low' },
  { id: 3, name: 'Priya Patel', email: 'priya@agency.co', plan: 'Starter', status: 'Churned', mrr: 0, joinedDate: '2023-11-20', churnRisk: 'High' },
  { id: 4, name: 'James Okafor', email: 'james@freelance.dev', plan: 'Starter', status: 'Trial', mrr: 29, joinedDate: '2024-03-01', churnRisk: 'Medium' },
  { id: 5, name: 'Emma Silva', email: 'emma@designstudio.com', plan: 'Pro', status: 'Active', mrr: 99, joinedDate: '2023-12-10', churnRisk: 'Low' },
  { id: 6, name: 'Liu Wei', email: 'liu@saasbuilder.co', plan: 'Starter', status: 'Active', mrr: 29, joinedDate: '2024-03-12', churnRisk: 'Medium' },
  { id: 7, name: 'Alex Thompson', email: 'alex@growthco.com', plan: 'Enterprise', status: 'Active', mrr: 499, joinedDate: '2023-10-05', churnRisk: 'Low' },
  { id: 8, name: 'Nina Russo', email: 'nina@creative.agency', plan: 'Pro', status: 'Active', mrr: 99, joinedDate: '2024-01-28', churnRisk: 'Low' },
  { id: 9, name: 'Tom Bradley', email: 'tom@venture.vc', plan: 'Enterprise', status: 'Active', mrr: 499, joinedDate: '2023-09-14', churnRisk: 'Low' },
  { id: 10, name: 'Aisha Diallo', email: 'aisha@techstartup.ng', plan: 'Starter', status: 'Trial', mrr: 29, joinedDate: '2024-03-18', churnRisk: 'Medium' },
  { id: 11, name: 'Carlos Mendez', email: 'carlos@softwareco.mx', plan: 'Pro', status: 'Active', mrr: 99, joinedDate: '2024-02-14', churnRisk: 'Low' },
  { id: 12, name: 'Sophie Laurent', email: 'sophie@digital.fr', plan: 'Starter', status: 'Churned', mrr: 0, joinedDate: '2023-12-01', churnRisk: 'High' },
];

export const cohortData = [
  { cohort: 'Jan', month1: 100, month2: 82, month3: 74, month4: 68, month5: 64, month6: 61 },
  { cohort: 'Feb', month1: 100, month2: 79, month3: 71, month4: 65, month5: 62, month6: 59 },
  { cohort: 'Mar', month1: 100, month2: 85, month3: 78, month4: 72, month5: 69, month6: 0 },
  { cohort: 'Apr', month1: 100, month2: 81, month3: 74, month4: 70, month5: 0, month6: 0 },
  { cohort: 'May', month1: 100, month2: 84, month3: 77, month4: 0, month5: 0, month6: 0 },
  { cohort: 'Jun', month1: 100, month2: 86, month3: 0, month4: 0, month5: 0, month6: 0 },
];