"use client";

import { useEffect, useState, useCallback } from "react";
import { crmService } from "@/services/crmService";
import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, GripVertical, Phone, Mail, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const COLUMNS = [
  { id: "NEW", title: "New Leads", color: "border-blue-500" },
  { id: "CONTACTED", title: "Contacted", color: "border-yellow-500" },
  { id: "QUALIFIED", title: "Qualified", color: "border-purple-500" },
  { id: "CONVERTED", title: "Converted", color: "border-green-500" },
];

export default function CrmDashboard() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: "", email: "", phone: "", company: "" });
  const { isAuthenticated } = useAuthStore();

  const fetchLeads = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const data = await crmService.getLeads();
      setLeads(data);
    } catch (error) {
      console.error("Failed to fetch leads", error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    // Optimistic UI update
    setLeads(prev => prev.map(lead => lead.id === leadId ? { ...lead, status: newStatus } : lead));
    try {
      await crmService.updateLeadStatus(leadId, newStatus);
    } catch (error) {
      // Revert on error
      fetchLeads();
    }
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await crmService.createLead(newLead);
      setIsModalOpen(false);
      setNewLead({ name: "", email: "", phone: "", company: "" });
      fetchLeads(); // Refresh list
    } catch (error) {
      console.error("Failed to create lead", error);
      alert("Failed to create lead. Please try again.");
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CRM Pipeline</h1>
          <p className="text-muted-foreground mt-1">Manage and track your incoming leads.</p>
        </div>
        
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger render={<Button className="bg-primary text-white hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-2" /> Add Lead
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Lead</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateLead} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={newLead.name} onChange={e => setNewLead({...newLead, name: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" value={newLead.company} onChange={e => setNewLead({...newLead, company: e.target.value})} />
              </div>
              <Button type="submit" className="w-full">Create Lead</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full">
          {COLUMNS.map(column => (
            <div key={column.id} className="w-80 flex flex-col h-full bg-muted/30 rounded-xl border border-border overflow-hidden">
              <div className={`p-4 border-t-4 ${column.color} bg-card border-b border-border flex justify-between items-center`}>
                <h3 className="font-semibold">{column.title}</h3>
                <span className="bg-muted px-2 py-0.5 rounded-full text-xs font-medium">
                  {leads.filter(l => l.status === column.id).length}
                </span>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                <AnimatePresence>
                  {loading ? (
                     <div className="text-center text-sm text-muted-foreground p-4">Loading...</div>
                  ) : leads.filter(l => l.status === column.id).map(lead => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={lead.id}
                    >
                      <Card className="cursor-grab active:cursor-grabbing border-border hover:border-primary/50 transition-colors shadow-sm relative group">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-sm line-clamp-1" title={lead.name}>{lead.name}</h4>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                               lead.score > 70 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                               lead.score > 40 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                               'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            }`}>
                              Score: {lead.score}
                            </span>
                          </div>
                          
                          <div className="space-y-1.5 mb-3">
                            <div className="flex items-center text-xs text-muted-foreground truncate" title={lead.email}>
                              <Mail className="w-3 h-3 mr-1.5 shrink-0" />
                              <span className="truncate">{lead.email}</span>
                            </div>
                            {lead.phone && (
                              <div className="flex items-center text-xs text-muted-foreground">
                                <Phone className="w-3 h-3 mr-1.5 shrink-0" />
                                <span>{lead.phone}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex justify-between items-center text-xs">
                            <span className="text-muted-foreground flex items-center">
                              <Clock className="w-3 h-3 mr-1" /> 
                              {new Date(lead.createdAt).toLocaleDateString()}
                            </span>
                            
                            {/* Simple inline status changer for MVP instead of full DnD library */}
                            <select 
                               className="text-xs border border-border rounded bg-background text-muted-foreground p-1 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 bottom-2"
                               value={lead.status}
                               onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            >
                               {COLUMNS.map(c => <option key={c.id} value={c.id}>Move to {c.title}</option>)}
                            </select>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
