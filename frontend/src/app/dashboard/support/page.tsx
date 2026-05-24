"use client";

import { useEffect, useState, useCallback } from "react";
import api from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ticket as TicketIcon, AlertCircle, CheckCircle, Clock } from "lucide-react";

export default function SupportDashboard() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = useCallback(async () => {
    try {
      const response = await api.get('/support');
      setTickets(response.data);
    } catch (error) {
      console.error("Failed to fetch tickets", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.patch(`/support/${id}/status`, { status: newStatus });
      setTickets(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Support Helpdesk</h1>
        <p className="text-muted-foreground mt-1">Manage customer support tickets and live escalations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Tickets", value: tickets.length, icon: TicketIcon, color: "text-blue-500" },
          { label: "Open", value: tickets.filter(t => t.status === 'OPEN').length, icon: AlertCircle, color: "text-red-500" },
          { label: "In Progress", value: tickets.filter(t => t.status === 'IN_PROGRESS').length, icon: Clock, color: "text-yellow-500" },
          { label: "Resolved", value: tickets.filter(t => t.status === 'RESOLVED').length, icon: CheckCircle, color: "text-green-500" }
        ].map((stat, i) => (
          <Card key={i} className="border-border">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color} opacity-80`} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle>Active Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-muted-foreground">Loading queue...</div>
          ) : tickets.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
              <TicketIcon className="w-12 h-12 text-muted-foreground opacity-20 mx-auto mb-4" />
              <h3 className="text-lg font-medium">Inbox Zero</h3>
              <p className="text-muted-foreground text-sm">There are no pending support tickets.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 font-medium">Subject</th>
                    <th className="px-6 py-3 font-medium">Customer</th>
                    <th className="px-6 py-3 font-medium">Priority</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="border-b border-border hover:bg-muted/20">
                      <td className="px-6 py-4 font-medium">{ticket.subject}</td>
                      <td className="px-6 py-4">
                        {ticket.user ? `${ticket.user.firstName} ${ticket.user.lastName}` : "Unknown"}
                        <div className="text-xs text-muted-foreground">{ticket.user?.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          ticket.priority === 'HIGH' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          ticket.priority === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>{ticket.priority}</span>
                      </td>
                      <td className="px-6 py-4 font-bold text-xs">{ticket.status}</td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {ticket.status === 'OPEN' && (
                          <Button size="sm" variant="outline" onClick={() => handleStatusChange(ticket.id, 'IN_PROGRESS')}>Start</Button>
                        )}
                        {ticket.status === 'IN_PROGRESS' && (
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleStatusChange(ticket.id, 'RESOLVED')}>Resolve</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
