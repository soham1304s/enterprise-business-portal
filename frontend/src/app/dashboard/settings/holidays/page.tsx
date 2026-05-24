"use client";

import React, { useState, useEffect } from "react";
import api from "@/services/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Calendar, Settings, Download, Building2, CalendarDays, Clock } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Holiday {
  id: string;
  name: string;
  date: string;
  description: string | null;
  type: string;
}

export default function HolidaysPage() {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("Official");

  const fetchHolidays = async () => {
    try {
      setLoading(true);
      const response = await api.get("/holidays");
      setHolidays(response.data);
    } catch (error) {
      console.error("Failed to fetch holidays:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const handleAddHoliday = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/holidays", { name, date, description, type });
      setIsModalOpen(false);
      setName("");
      setDate("");
      setDescription("");
      setType("Official");
      fetchHolidays();
    } catch (error) {
      console.error("Failed to add holiday:", error);
    }
  };

  const currentYear = 2026; 
  const currentMonth = 4; // May (0-indexed for Date methods)

  const holidaysThisYear = holidays.filter((h) => new Date(h.date).getFullYear() === currentYear);
  const holidaysThisMonth = holidaysThisYear.filter((h) => new Date(h.date).getMonth() === currentMonth);

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Official Holidays</h1>
          <p className="text-muted-foreground mt-2">
            Manage company holidays for 2026 — applies to timesheet, leave & attendance
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" /> Import Holidays
          </Button>
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" /> Weekend Config
          </Button>
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger render={<Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground" />}>
              <Plus className="w-4 h-4" /> Add Holiday
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Holiday</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddHoliday} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Holiday Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g., New Year's Day" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select value={type} onValueChange={(val) => setType(val || "Official")}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Official">Official</SelectItem>
                      <SelectItem value="Optional">Optional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Additional details..." />
                </div>
                <div className="flex justify-end pt-4">
                  <Button type="submit">Save Holiday</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-card shadow-sm border-muted/60">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <CalendarDays className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total in 2026</p>
              <h3 className="text-3xl font-bold">{holidaysThisYear.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border-muted/60">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-blue-500/10 text-blue-500">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Upcoming this month</p>
              <h3 className="text-3xl font-bold">{holidaysThisMonth.length}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card shadow-sm border-muted/60">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-full bg-purple-500/10 text-purple-500">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Organizations</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold">1</h3>
                <span className="text-sm font-medium text-muted-foreground">current org</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calendar Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b pb-4">
          <div>
            <h2 className="text-xl font-semibold">Holiday Calendar</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {holidaysThisMonth.length} holidays in May 2026
            </p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <div className="bg-muted/30 p-5 border-b flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-lg">May 2026</h3>
          </div>
          
          <div className="p-8">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : holidaysThisMonth.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-5">
                  <CalendarDays className="w-8 h-8 text-muted-foreground/60" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No holidays this month</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-8">
                  Click &quot;Add Holiday&quot; to mark days off for your organization.
                </p>
                <Button variant="outline" onClick={() => setIsModalOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" /> Add Holiday
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {holidaysThisMonth.map((holiday) => {
                  const dateObj = new Date(holiday.date);
                  return (
                    <div key={holiday.id} className="flex items-center gap-6 p-5 rounded-xl border border-muted/60 bg-background hover:border-primary/30 hover:shadow-sm transition-all">
                      <div className="flex flex-col items-center justify-center bg-primary/10 text-primary rounded-xl w-16 h-16 shrink-0">
                        <span className="text-xs font-semibold uppercase tracking-wider">{dateObj.toLocaleString('en-US', { month: 'short' })}</span>
                        <span className="text-2xl font-bold leading-none mt-1">{dateObj.getDate()}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold">{holiday.name}</h4>
                        <div className="flex items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                          <span className="font-medium">
                            {dateObj.toLocaleString('en-US', { weekday: 'long' })}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-muted-foreground/40"></span>
                          <span className="px-2.5 py-0.5 rounded-full bg-muted text-xs font-medium text-foreground">
                            {holiday.type}
                          </span>
                        </div>
                        {holiday.description && (
                          <p className="text-sm mt-3 text-muted-foreground bg-muted/30 p-2.5 rounded-md border border-muted/50">{holiday.description}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
