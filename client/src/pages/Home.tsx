import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Target, Briefcase, Activity, CheckCircle2, XCircle, TrendingUp, DollarSign, BarChart3 } from "lucide-react";
import { format } from "date-fns";
import { calculateMetrics } from "@/lib/metrics";

// --- MOCK DATA ---
const CUSTOMERS = [
  { customer_id: "CUST-001", name: "Alice Freeman", email: "alice@example.com", company: "Acme Corp", signup_date: "2023-01-15", status: "active" as const },
  { customer_id: "CUST-002", name: "Bob Smith", email: "bob@globex.io", company: "Globex", signup_date: "2023-03-22", status: "churned" as const },
  { customer_id: "CUST-003", name: "Charlie Davis", email: "charlie@initech.com", company: "Initech", signup_date: "2023-06-10", status: "active" as const },
  { customer_id: "CUST-004", name: "Diana Prince", email: "diana@themyscira.gov", company: "Themyscira LLC", signup_date: "2023-10-02", status: "active" as const },
];

const LEADS = [
  { lead_id: "LEAD-101", name: "Diana Prince", email: "diana@themyscira.gov", source: "Website", created_date: "2023-10-01", converted_to_customer: true },
  { lead_id: "LEAD-102", name: "Evan Wright", email: "evan@startup.io", source: "Referral", created_date: "2023-10-05", converted_to_customer: false },
  { lead_id: "LEAD-103", name: "Fiona Gallagher", email: "fiona@gallagher.com", source: "Cold Call", created_date: "2023-10-18", converted_to_customer: false },
];

const DEALS = [
  { deal_id: "DEAL-501", customer_id: "CUST-001", deal_value: 12000, stage: "closed_won" as const, created_date: "2023-02-01", closed_date: "2023-03-15" },
  { deal_id: "DEAL-502", customer_id: "CUST-003", deal_value: 8500, stage: "negotiation" as const, created_date: "2023-09-10", closed_date: null },
  { deal_id: "DEAL-503", customer_id: "CUST-002", deal_value: 4000, stage: "closed_lost" as const, created_date: "2023-04-12", closed_date: "2023-05-20" },
  { deal_id: "DEAL-504", customer_id: "CUST-004", deal_value: 25000, stage: "proposal" as const, created_date: "2023-10-15", closed_date: null },
];

const ENGAGEMENTS = [
  { engagement_id: "ENG-901", customer_id: "CUST-001", event_type: "app_login" as const, timestamp: "2023-10-24T08:30:00Z" },
  { engagement_id: "ENG-902", customer_id: "CUST-003", event_type: "email_open" as const, timestamp: "2023-10-24T09:15:00Z" },
  { engagement_id: "ENG-903", customer_id: "CUST-001", event_type: "website_visit" as const, timestamp: "2023-10-24T10:05:00Z" },
  { engagement_id: "ENG-904", customer_id: "CUST-004", event_type: "click" as const, timestamp: "2023-10-24T11:20:00Z" },
];

// Helper functions
const formatCurrency = (value: number) => new Intl.NumberNumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
const formatDate = (dateString: string) => format(new Date(dateString), 'MMM d, yyyy');
const formatDateTime = (dateString: string) => format(new Date(dateString), 'MMM d, yyyy h:mm a');

const formatStage = (stage: string) => {
  return stage.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const formatEventType = (type: string) => {
  return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function Home() {
  const metrics = calculateMetrics(CUSTOMERS, LEADS, DEALS, ENGAGEMENTS);

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">CRM Dashboard</h1>
          <p className="text-slate-500 text-lg">Manage your business relationships, sales pipeline, and user activity.</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Customers */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                Total Customers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.totalCustomers}</div>
              <p className="text-xs text-slate-500 mt-1">{metrics.activeCustomers} active</p>
            </CardContent>
          </Card>

          {/* Revenue */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                Closed Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${(metrics.revenue / 1000).toFixed(1)}k</div>
              <p className="text-xs text-slate-500 mt-1">{metrics.closedDealsCount} deals won</p>
            </CardContent>
          </Card>

          {/* Pipeline Revenue */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-500" />
                Pipeline Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${(metrics.pipelineRevenue / 1000).toFixed(1)}k</div>
              <p className="text-xs text-slate-500 mt-1">{metrics.pipelineDealsCount} deals in progress</p>
            </CardContent>
          </Card>

          {/* Customer Lifetime Value */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-purple-500" />
                CLV
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${(metrics.customerLifetimeValue / 1000).toFixed(1)}k</div>
              <p className="text-xs text-slate-500 mt-1">per active customer</p>
            </CardContent>
          </Card>

          {/* Churn Rate */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Target className="w-4 h-4 text-red-500" />
                Churn Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.churnRate.toFixed(1)}%</div>
              <p className="text-xs text-slate-500 mt-1">{CUSTOMERS.filter(c => c.status === 'churned').length} churned</p>
            </CardContent>
          </Card>

          {/* Retention Rate */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Retention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.retentionRate.toFixed(1)}%</div>
              <p className="text-xs text-slate-500 mt-1">active customers</p>
            </CardContent>
          </Card>

          {/* Lead Conversion Rate */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-500" />
                Lead Conv. Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{metrics.leadConversionRate.toFixed(1)}%</div>
              <p className="text-xs text-slate-500 mt-1">of total leads</p>
            </CardContent>
          </Card>

          {/* Average Deal Value */}
          <Card className="border-slate-200 shadow-sm rounded-xl hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-cyan-500" />
                Avg. Deal Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">${(metrics.averageDealValue / 1000).toFixed(1)}k</div>
              <p className="text-xs text-slate-500 mt-1">closed deals</p>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="customers" className="space-y-6">
          <TabsList className="bg-white border shadow-sm p-1 rounded-xl h-auto">
            <TabsTrigger 
              value="customers" 
              className="rounded-lg px-4 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              data-testid="tab-customers"
            >
              <Users className="w-4 h-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger 
              value="leads" 
              className="rounded-lg px-4 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              data-testid="tab-leads"
            >
              <Target className="w-4 h-4 mr-2" />
              Leads
            </TabsTrigger>
            <TabsTrigger 
              value="deals" 
              className="rounded-lg px-4 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              data-testid="tab-deals"
            >
              <Briefcase className="w-4 h-4 mr-2" />
              Deals
            </TabsTrigger>
            <TabsTrigger 
              value="engagement" 
              className="rounded-lg px-4 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              data-testid="tab-engagement"
            >
              <Activity className="w-4 h-4 mr-2" />
              Engagement
            </TabsTrigger>
          </TabsList>

          {/* CUSTOMERS TAB */}
          <TabsContent value="customers" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-white border-b border-slate-100 pb-4">
                <CardTitle className="text-xl">Customer Directory</CardTitle>
                <CardDescription>View and manage all active and churned clients.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Signup Date</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CUSTOMERS.map((customer) => (
                      <TableRow key={customer.customer_id} className="hover:bg-slate-50/50">
                        <TableCell className="font-medium text-slate-500">{customer.customer_id}</TableCell>
                        <TableCell className="font-semibold">{customer.name}</TableCell>
                        <TableCell>{customer.company}</TableCell>
                        <TableCell className="text-slate-500">{customer.email}</TableCell>
                        <TableCell>{formatDate(customer.signup_date)}</TableCell>
                        <TableCell className="text-right">
                          <Badge variant={customer.status === 'active' ? 'default' : 'secondary'} 
                                 className={customer.status === 'active' ? 'bg-emerald-500 hover:bg-emerald-600' : ''}>
                            {customer.status.toUpperCase()}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* LEADS TAB */}
          <TabsContent value="leads" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-white border-b border-slate-100 pb-4">
                <CardTitle className="text-xl">Lead Pipeline</CardTitle>
                <CardDescription>Track prospective clients and conversion status.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead className="text-right">Converted</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {LEADS.map((lead) => (
                      <TableRow key={lead.lead_id} className="hover:bg-slate-50/50">
                        <TableCell className="font-medium text-slate-500">{lead.lead_id}</TableCell>
                        <TableCell className="font-semibold">{lead.name}</TableCell>
                        <TableCell className="text-slate-500">{lead.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-slate-600">{lead.source}</Badge>
                        </TableCell>
                        <TableCell>{formatDate(lead.created_date)}</TableCell>
                        <TableCell className="text-right">
                          {lead.converted_to_customer ? (
                            <div className="flex justify-end items-center text-emerald-600 font-medium">
                              <CheckCircle2 className="w-4 h-4 mr-1.5" /> Yes
                            </div>
                          ) : (
                            <div className="flex justify-end items-center text-slate-400">
                              <XCircle className="w-4 h-4 mr-1.5" /> No
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* DEALS TAB */}
          <TabsContent value="deals" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-white border-b border-slate-100 pb-4">
                <CardTitle className="text-xl">Sales Deals</CardTitle>
                <CardDescription>Monitor active negotiations and closed revenue.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Created Date</TableHead>
                      <TableHead>Closed Date</TableHead>
                      <TableHead className="text-right">Stage</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {DEALS.map((deal) => {
                      const customer = CUSTOMERS.find(c => c.customer_id === deal.customer_id);
                      
                      let badgeVariant: "default" | "secondary" | "destructive" | "outline" = "secondary";
                      let badgeColor = "";
                      
                      if (deal.stage === "closed_won") {
                        badgeVariant = "default";
                        badgeColor = "bg-emerald-500 hover:bg-emerald-600";
                      } else if (deal.stage === "closed_lost") {
                        badgeVariant = "destructive";
                      } else if (deal.stage === "negotiation") {
                        badgeVariant = "default";
                        badgeColor = "bg-amber-500 hover:bg-amber-600";
                      } else {
                        badgeVariant = "outline";
                      }

                      return (
                        <TableRow key={deal.deal_id} className="hover:bg-slate-50/50">
                          <TableCell className="font-medium text-slate-500">{deal.deal_id}</TableCell>
                          <TableCell className="font-semibold">{customer?.name || deal.customer_id}</TableCell>
                          <TableCell className="font-medium">
                            ${deal.deal_value.toLocaleString()}
                          </TableCell>
                          <TableCell>{formatDate(deal.created_date)}</TableCell>
                          <TableCell className="text-slate-500">
                            {deal.closed_date ? formatDate(deal.closed_date) : "—"}
                          </TableCell>
                          <TableCell className="text-right">
                            <Badge variant={badgeVariant} className={badgeColor}>
                              {formatStage(deal.stage)}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ENGAGEMENT TAB */}
          <TabsContent value="engagement" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-slate-200 shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="bg-white border-b border-slate-100 pb-4">
                <CardTitle className="text-xl">Activity Feed</CardTitle>
                <CardDescription>Recent touchpoints and events from your customers.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Event</TableHead>
                      <TableHead className="text-right">Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ENGAGEMENTS.map((engagement) => {
                      const customer = CUSTOMERS.find(c => c.customer_id === engagement.customer_id);
                      return (
                        <TableRow key={engagement.engagement_id} className="hover:bg-slate-50/50">
                          <TableCell className="font-medium text-slate-500">{engagement.engagement_id}</TableCell>
                          <TableCell className="font-semibold">{customer?.name || engagement.customer_id}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-indigo-50/50 text-indigo-700 border-indigo-200">
                              {formatEventType(engagement.event_type)}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right text-slate-500">
                            {formatDateTime(engagement.timestamp)}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}