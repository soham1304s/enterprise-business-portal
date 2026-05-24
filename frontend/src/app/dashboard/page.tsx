"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, Calculator, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { name: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
  { name: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
];

const recentLeads = [
  { name: "Alice Johnson", company: "TechCorp", status: "New", value: "$5,000" },
  { name: "Bob Smith", company: "Global Industries", status: "Contacted", value: "$12,000" },
  { name: "Charlie Davis", company: "Retail Hub", status: "Negotiating", value: "$3,500" },
  { name: "Diana Evans", company: "NextGen Software", status: "Won", value: "$25,000" },
  { name: "Ethan Ford", company: "BuildIt Construction", status: "New", value: "$8,200" },
];

export default function DashboardPage() {
  const { user } = useAuthStore();

  const stats = [
    { title: "Total Leads", value: "1,284", icon: <Users className="w-4 h-4 text-primary" />, trend: "+12%" },
    { title: "Active Jobs", value: "45", icon: <Briefcase className="w-4 h-4 text-blue-500" />, trend: "+4%" },
    { title: "Revenue", value: "$45,231", icon: <Calculator className="w-4 h-4 text-green-500" />, trend: "+23%" },
    { title: "Conversion", value: "18.2%", icon: <TrendingUp className="w-4 h-4 text-orange-500" />, trend: "+2%" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back, {user?.firstName || "Admin"}. Here's what's happening today.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-500 mt-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" /> {stat.trend} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-border shadow-sm">
          <CardHeader>
            <CardTitle>Recent Revenue</CardTitle>
          </CardHeader>
          <CardContent className="w-full pt-4">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="total" stroke="#6C63FF" fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3 border-border shadow-sm">
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 pt-4">
              {recentLeads.map((lead, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-none">{lead.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">{lead.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{lead.value}</p>
                    <div className="mt-1 flex items-center justify-end">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${lead.status === 'Won' ? 'bg-green-100 text-green-800 dark:bg-green-500/20 dark:text-green-400' :
                        lead.status === 'Negotiating' ? 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-400' :
                          'bg-blue-100 text-blue-800 dark:bg-blue-500/20 dark:text-blue-400'
                        }`}>
                        {lead.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
