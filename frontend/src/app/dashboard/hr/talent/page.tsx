"use client";

import React, { useState, useEffect } from "react";
import api from "@/services/api";
import { Users, Search, Download, Eye, MapPin, Mail, Phone, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface Job {
  id: string;
  title: string;
  department: string;
}

interface Application {
  id: string;
  resumeUrl: string;
  status: string;
  createdAt: string;
  user: User;
  job: Job;
}

export default function TalentPoolPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchTalent = async () => {
      try {
        const response = await api.get("/hr/talent");
        setApplications(response.data);
      } catch (error) {
        console.error("Failed to fetch talent pool:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTalent();
  }, []);

  const filteredApplications = applications.filter(app => 
    `${app.user.firstName} ${app.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.job.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case 'HIRED': return <Badge className="bg-green-500 hover:bg-green-600">Hired</Badge>;
      case 'INTERVIEW': return <Badge className="bg-blue-500 hover:bg-blue-600">Interview</Badge>;
      case 'REJECTED': return <Badge className="bg-red-500 hover:bg-red-600">Rejected</Badge>;
      case 'REVIEWING': return <Badge className="bg-amber-500 hover:bg-amber-600">Reviewing</Badge>;
      default: return <Badge className="bg-slate-500 hover:bg-slate-600">Applied</Badge>;
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
            <Users size={16} />
            Hiring Suite
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Talent Pool
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            A comprehensive view of all candidates who have applied to open positions.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search candidates, jobs..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="shrink-0 gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Candidates", value: applications.length, color: "text-primary" },
          { label: "In Review", value: applications.filter(a => a.status === 'REVIEWING').length, color: "text-amber-500" },
          { label: "Interviewing", value: applications.filter(a => a.status === 'INTERVIEW').length, color: "text-blue-500" },
          { label: "Hired", value: applications.filter(a => a.status === 'HIRED').length, color: "text-green-500" },
        ].map((stat, i) => (
          <Card key={i} className="border-border/50 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <h3 className={`text-3xl font-bold mt-2 ${stat.color}`}>{loading ? "-" : stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Talent Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : filteredApplications.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border">
          <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">No candidates found</h3>
          <p className="text-muted-foreground mt-1">Try adjusting your search filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApplications.map((app) => (
            <Card key={app.id} className="group overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-all hover:border-primary/20">
              <CardContent className="p-0">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                        <span className="font-bold text-primary text-lg">
                          {app.user.firstName[0]}{app.user.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                          {app.user.firstName} {app.user.lastName}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[120px]">{app.job.title}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="truncate">{app.user.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>{app.user.phone || "Not provided"}</span>
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
                      <span className="text-xs font-medium text-muted-foreground">Status</span>
                      {getStatusBadge(app.status)}
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted/30 px-6 py-4 flex gap-3 border-t border-border/50">
                  <Button variant="default" className="w-full gap-2">
                    <Eye className="w-4 h-4" /> View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
