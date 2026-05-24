"use client";

import { useEffect, useState, useCallback } from "react";
import { financeService } from "@/services/financeService";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, FileText, Plus, Download, TrendingUp, CheckCircle, Clock, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function FinanceDashboard() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newInvoice, setNewInvoice] = useState({ userId: "", serviceId: "", amount: 0, dueDate: "" });

  const fetchInvoices = useCallback(async () => {
    try {
      const data = await financeService.getInvoices();
      setInvoices(data);
    } catch (error) {
      console.error("Failed to fetch invoices", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: newStatus } : inv));
    try {
      await financeService.updateInvoiceStatus(id, newStatus);
    } catch (error) {
      fetchInvoices();
    }
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await financeService.createInvoice({
        ...newInvoice,
        amount: Number(newInvoice.amount)
      });
      setIsModalOpen(false);
      setNewInvoice({ userId: "", serviceId: "", amount: 0, dueDate: "" });
      fetchInvoices();
    } catch (error) {
      console.error("Failed to create invoice", error);
      alert("Failed to create invoice. Verify the User ID exists.");
    }
  };

  // KPI Calculations
  const totalRevenue = invoices.filter(i => i.status === 'PAID').reduce((sum, i) => sum + i.amount, 0);
  const pendingAmount = invoices.filter(i => i.status === 'PENDING').reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Finance & Billing</h1>
          <p className="text-muted-foreground mt-1">Manage invoices, track revenue, and monitor payments.</p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger render={<Button className="bg-primary text-white hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-2" /> Create Invoice
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Generate New Invoice</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateInvoice} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="userId">Client ID (UUID)</Label>
                <Input id="userId" placeholder="Enter valid User ID" value={newInvoice.userId} onChange={e => setNewInvoice({...newInvoice, userId: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="serviceId">Service ID (Optional UUID)</Label>
                <Input id="serviceId" placeholder="Leave blank for custom" value={newInvoice.serviceId} onChange={e => setNewInvoice({...newInvoice, serviceId: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount ($)</Label>
                <Input id="amount" type="number" min="1" value={newInvoice.amount || ""} onChange={e => setNewInvoice({...newInvoice, amount: Number(e.target.value)})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Input id="dueDate" type="date" value={newInvoice.dueDate} onChange={e => setNewInvoice({...newInvoice, dueDate: e.target.value})} required />
              </div>
              <Button type="submit" className="w-full">Issue Invoice</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-muted-foreground">Total Revenue</h3>
                <div className="p-2 bg-green-500/10 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" /></div>
              </div>
              <h2 className="text-3xl font-bold">${totalRevenue.toLocaleString()}</h2>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-muted-foreground">Pending Payments</h3>
                <div className="p-2 bg-yellow-500/10 rounded-lg"><Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" /></div>
              </div>
              <h2 className="text-3xl font-bold">${pendingAmount.toLocaleString()}</h2>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="border-border shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-muted-foreground">Total Invoices</h3>
                <div className="p-2 bg-primary/10 rounded-lg"><FileText className="w-5 h-5 text-primary" /></div>
              </div>
              <h2 className="text-3xl font-bold">{invoices.length}</h2>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Invoices List */}
      <Card className="border-border shadow-sm">
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-10 text-muted-foreground">Loading invoices...</div>
          ) : invoices.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
              <FileText className="w-12 h-12 text-muted-foreground opacity-20 mx-auto mb-4" />
              <h3 className="text-lg font-medium">No invoices generated</h3>
              <p className="text-muted-foreground text-sm mb-4">Create an invoice to start tracking payments.</p>
              <Button variant="outline">Create Invoice</Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 font-medium">Invoice ID</th>
                    <th className="px-6 py-3 font-medium">Client</th>
                    <th className="px-6 py-3 font-medium">Service</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs">{invoice.id.split('-')[0].toUpperCase()}</td>
                      <td className="px-6 py-4">
                        {invoice.user ? `${invoice.user.firstName} ${invoice.user.lastName}` : "Unknown"}
                      </td>
                      <td className="px-6 py-4">{invoice.service ? invoice.service.name : "Custom Service"}</td>
                      <td className="px-6 py-4 font-bold">${invoice.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center w-fit px-2.5 py-1 rounded-full text-xs font-bold ${
                          invoice.status === 'PAID' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                          invoice.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {invoice.status === 'PAID' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {invoice.status === 'PENDING' && <Clock className="w-3 h-3 mr-1" />}
                          {invoice.status === 'CANCELLED' && <XCircle className="w-3 h-3 mr-1" />}
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        {invoice.status === 'PENDING' && (
                          <Button size="sm" variant="outline" className="h-8 text-xs text-green-600" onClick={() => handleStatusChange(invoice.id, 'PAID')}>
                            Mark Paid
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Download className="w-4 h-4 text-muted-foreground" />
                        </Button>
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
