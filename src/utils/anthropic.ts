import { revenueData, users, trafficData } from '../data/mockData';
import { User, RevenueData, TrafficData } from '../types';

const totalMRR = revenueData[revenueData.length - 1].mrr;
const activeUsers = users.filter((u: User) => u.status === 'Active').length;
const churnedUsers = users.filter((u: User) => u.status === 'Churned').length;
const totalRevenue = revenueData.reduce((sum: number, d: RevenueData) => sum + d.mrr, 0);
const avgGrowth = ((revenueData[11].mrr - revenueData[0].mrr) / revenueData[0].mrr * 100).toFixed(1);
const totalPageViews = trafficData.reduce((sum: number, d: TrafficData) => sum + d.pageViews, 0);

const DATA_CONTEXT = `
NEXUS ANALYTICS — BUSINESS DATA SUMMARY

Revenue:
- Current MRR: $${totalMRR.toLocaleString()}
- Annual Run Rate: $${(totalMRR * 12).toLocaleString()}
- YTD Revenue Growth: ${avgGrowth}%
- Total Revenue (12 months): $${totalRevenue.toLocaleString()}
- Jan MRR: $42,000 → Dec MRR: $104,200

Users:
- Active Users: ${activeUsers}
- Churned Users: ${churnedUsers}
- Trial Users: ${users.filter((u: User) => u.status === 'Trial').length}
- Enterprise Plan: ${users.filter((u: User) => u.plan === 'Enterprise').length} users @ $499/mo
- Pro Plan: ${users.filter((u: User) => u.plan === 'Pro').length} users @ $99/mo
- Starter Plan: ${users.filter((u: User) => u.plan === 'Starter').length} users @ $29/mo

Traffic:
- Total Page Views (12 months): ${totalPageViews.toLocaleString()}
- Dec Page Views: 258,000 (highest this year)
- Top Channels: Organic Search 42%, Direct 28%, Referral 18%

Key Metrics:
- Churn Rate: ${((churnedUsers / users.length) * 100).toFixed(1)}%
- Average Revenue Per User: $${Math.round(totalMRR / activeUsers)}
- Conversion Rate (visitor to paid): 1.1%
`;

export async function generateAIReport(dateRange: string, customPrompt?: string): Promise<string> {
  const prompt = customPrompt ||
    `Analyse the following SaaS business data for the period: ${dateRange}.
    Write a professional business intelligence report with:
    1. Executive Summary (2-3 sentences)
    2. Revenue Analysis (trends, growth, concerns)
    3. User & Retention Analysis (churn, acquisition, plan distribution)
    4. Traffic & Conversion Analysis
    5. Key Risks & Opportunities
    6. Recommendations (3 specific, actionable items)
    Be specific with numbers. Write like a senior business analyst.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: DATA_CONTEXT + '\n\n' + prompt }],
    }),
  });

  if (!response.ok) throw new Error('AI request failed');
  const data = await response.json();
  return data.content[0].text;
}