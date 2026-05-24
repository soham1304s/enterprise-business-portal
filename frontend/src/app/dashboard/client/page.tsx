"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Ticket, CreditCard, Download, ShieldCheck } from "lucide-react";

export default function ClientDashboard() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.firstName}</h1>
          <p className="text-muted-foreground mt-1">Manage your active services, invoices, and support tickets.</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white">
          <Ticket className="w-4 h-4 mr-2" /> New Support Ticket
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border shadow-sm bg-gradient-to-br from-background to-primary/5">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-1">Active Services</h3>
            <p className="text-muted-foreground text-sm">You have 2 active subscriptions.</p>
          </CardContent>
        </Card>
        
        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center mb-4 text-yellow-600 dark:text-yellow-400">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-1">Unpaid Invoices</h3>
            <p className="text-muted-foreground text-sm">$0.00 outstanding balance.</p>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
              <Ticket className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-1">Open Tickets</h3>
            <p className="text-muted-foreground text-sm">Our team is reviewing 0 tickets.</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Invoices</CardTitle>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground text-sm">
              <FileText className="w-8 h-8 opacity-20 mx-auto mb-2" />
              You have no recent invoices.
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Support History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-muted-foreground text-sm">
              <Ticket className="w-8 h-8 opacity-20 mx-auto mb-2" />
              You haven't submitted any tickets yet.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
