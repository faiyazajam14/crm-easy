// Mock data types
export interface Customer {
  customer_id: string;
  name: string;
  email: string;
  company: string;
  signup_date: string;
  status: "active" | "churned";
}

export interface Lead {
  lead_id: string;
  name: string;
  email: string;
  source: string;
  created_date: string;
  converted_to_customer: boolean;
}

export interface Deal {
  deal_id: string;
  customer_id: string;
  deal_value: number;
  stage: "lead" | "proposal" | "negotiation" | "closed_won" | "closed_lost";
  created_date: string;
  closed_date: string | null;
}

export interface Engagement {
  engagement_id: string;
  customer_id: string;
  event_type: "email_open" | "click" | "website_visit" | "app_login";
  timestamp: string;
}

export interface MetricsData {
  totalCustomers: number;
  activeCustomers: number;
  revenue: number;
  customerLifetimeValue: number;
  pipelineRevenue: number;
  churnRate: number;
  newCustomers: number;
  leadsGenerated: number;
  leadConversionRate: number;
  retentionRate: number;
  engagementScore: Map<string, number>;
  averageDealValue: number;
  closedDealsCount: number;
  pipelineDealsCount: number;
}

export function calculateMetrics(
  customers: Customer[],
  leads: Lead[],
  deals: Deal[],
  engagements: Engagement[],
  timeframeDays: number = 90
): MetricsData {
  const now = new Date();
  const timeframeStart = new Date(now.getTime() - timeframeDays * 24 * 60 * 60 * 1000);

  // Total and active customers
  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === "active").length;

  // Revenue calculations
  const closedWonDeals = deals.filter((d) => d.stage === "closed_won");
  const revenue = closedWonDeals.reduce((sum, d) => sum + d.deal_value, 0);
  const closedDealsCount = closedWonDeals.length;
  const averageDealValue = closedDealsCount > 0 ? revenue / closedDealsCount : 0;

  // Customer Lifetime Value
  const customerLifetimeValue = activeCustomers > 0 ? revenue / activeCustomers : 0;

  // Pipeline revenue (non-closed deals)
  const nonClosedDeals = deals.filter(
    (d) => d.stage !== "closed_won" && d.stage !== "closed_lost"
  );
  const pipelineRevenue = nonClosedDeals.reduce((sum, d) => sum + d.deal_value, 0);
  const pipelineDealsCount = nonClosedDeals.length;

  // Churn rate
  const churnedCustomers = customers.filter((c) => c.status === "churned").length;
  const churnRate = totalCustomers > 0 ? (churnedCustomers / totalCustomers) * 100 : 0;

  // New customers in timeframe
  const newCustomers = customers.filter((c) => {
    const signupDate = new Date(c.signup_date);
    return signupDate >= timeframeStart;
  }).length;

  // Leads generated in timeframe
  const leadsGenerated = leads.filter((l) => {
    const createdDate = new Date(l.created_date);
    return createdDate >= timeframeStart;
  }).length;

  // Lead conversion rate
  const convertedLeads = leads.filter((l) => l.converted_to_customer).length;
  const leadConversionRate = leads.length > 0 ? (convertedLeads / leads.length) * 100 : 0;

  // Retention rate
  const retentionRate = totalCustomers > 0 ? (activeCustomers / totalCustomers) * 100 : 0;

  // Engagement score per customer
  const engagementScore = new Map<string, number>();
  const eventPoints: Record<string, number> = {
    email_open: 1,
    click: 2,
    website_visit: 1,
    app_login: 3,
  };

  // Initialize all customers with 0 score
  customers.forEach((c) => engagementScore.set(c.customer_id, 0));

  // Calculate engagement scores
  engagements.forEach((e) => {
    const points = eventPoints[e.event_type] || 0;
    const current = engagementScore.get(e.customer_id) || 0;
    engagementScore.set(e.customer_id, current + points);
  });

  return {
    totalCustomers,
    activeCustomers,
    revenue,
    customerLifetimeValue,
    pipelineRevenue,
    churnRate,
    newCustomers,
    leadsGenerated,
    leadConversionRate,
    retentionRate,
    engagementScore,
    averageDealValue,
    closedDealsCount,
    pipelineDealsCount,
  };
}
