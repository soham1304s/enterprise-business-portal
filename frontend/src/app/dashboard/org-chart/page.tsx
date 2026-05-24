"use client";

import React, { useState, useEffect } from "react";
import api from "@/services/api";
import { Network, Search, User, Briefcase, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  designation: string | null;
  department: string;
  avatarUrl: string | null;
  managerId: string | null;
}

export default function OrgChartPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrgChart = async () => {
      try {
        const response = await api.get("/employees/org-chart");
        setEmployees(response.data);
      } catch (error) {
        console.error("Failed to fetch org chart:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrgChart();
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
            <Network size={16} />
            My Org
            <Badge className="bg-[#e74c3c] hover:bg-[#c0392b] ml-2 text-[10px] uppercase">Beta</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Organization Chart
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Visualize the reporting structure and hierarchy of your company.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : employees.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border flex flex-col items-center">
          <Network className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">No employees found</h3>
          <p className="text-muted-foreground mt-1 max-w-md text-center">
            Add employees to your organization to generate the interactive org chart.
          </p>
        </div>
      ) : (
        <div className="bg-card border border-border shadow-sm rounded-xl p-8 min-h-[500px] flex items-center justify-center overflow-auto relative">
          
          <div className="absolute top-4 right-4 bg-muted/50 p-3 rounded-lg border border-border text-sm text-muted-foreground max-w-xs">
            Interactive visualization coming in Phase 2. Currently showing raw employee nodes.
          </div>

          <div className="flex flex-wrap gap-6 justify-center">
            {employees.map(emp => (
              <div key={emp.id} className="bg-background border border-border shadow-sm rounded-xl p-6 w-64 flex flex-col items-center text-center hover:border-primary/50 transition-colors">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0 border border-primary/20 mb-4">
                  <span className="font-bold text-primary text-xl">
                    {emp.firstName[0]}{emp.lastName[0]}
                  </span>
                </div>
                <h3 className="font-bold text-lg">{emp.firstName} {emp.lastName}</h3>
                <p className="text-sm font-medium text-primary mt-1">{emp.designation || "Employee"}</p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-xs text-muted-foreground mt-3">
                  <Briefcase className="w-3.5 h-3.5" />
                  {emp.department}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
