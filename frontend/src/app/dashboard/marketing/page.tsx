"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { ArrowUpRight, Megaphone, MousePointerClick, Search, Users } from "lucide-react";
import { marketingService } from "@/services/marketingService";

export default function MarketingDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await marketingService.getStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch marketing stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading || !stats) {
    return <div className="p-10 text-center text-muted-foreground">Loading marketing analytics...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Digital Marketing</h1>
        <p className="text-muted-foreground mt-1">Track SEO performance, ad campaigns, and generated leads.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Visitors", value: stats.totalVisitors >= 1000 ? `${(stats.totalVisitors / 1000).toFixed(1)}K` : stats.totalVisitors, change: "+14%", icon: Users, color: "text-blue-500" },
          { label: "Conversion Rate", value: `${stats.conversionRate}%`, change: "+1.2%", icon: MousePointerClick, color: "text-green-500" },
          { label: "Active Campaigns", value: stats.activeCampaigns, change: "0", icon: Megaphone, color: "text-purple-500" },
          { label: "SEO Rank Avg", value: "#4", change: "+2", icon: Search, color: "text-yellow-500" }
        ].map((stat, i) => (
          <Card key={i} className="border-border">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-lg bg-muted ${stat.color} bg-opacity-10`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="flex items-center text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                  {stat.change} <ArrowUpRight className="w-3 h-3 ml-1" />
                </div>
              </div>
              <div>
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground mt-1">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 md:h-[400px]">
        <Card className="border-border shadow-sm h-full flex flex-col">
          <CardHeader>
            <CardTitle>Website Traffic (YTD)</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="visitors" stroke="#6C63FF" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm h-full flex flex-col">
          <CardHeader>
            <CardTitle>Lead Generation</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" opacity={0.2} vertical={false} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', color: 'hsl(var(--foreground))' }}
                  cursor={{fill: 'hsl(var(--muted))'}}
                />
                <Bar dataKey="leads" fill="#22C55E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
