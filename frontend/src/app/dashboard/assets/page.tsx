"use client";

import React, { useState, useEffect } from "react";
import api from "@/services/api";
import { Monitor, Search, Plus, Laptop, Smartphone, ShieldCheck, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
}

interface Asset {
  id: string;
  name: string;
  category: string;
  serialNumber: string | null;
  status: string;
  assignedTo: Employee | null;
  createdAt: string;
}

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const response = await api.get("/assets");
        setAssets(response.data);
      } catch (error) {
        console.error("Failed to fetch assets:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.serialNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case 'AVAILABLE': return <Badge className="bg-green-500 hover:bg-green-600">Available</Badge>;
      case 'ASSIGNED': return <Badge className="bg-blue-500 hover:bg-blue-600">Assigned</Badge>;
      case 'MAINTENANCE': return <Badge className="bg-amber-500 hover:bg-amber-600">Maintenance</Badge>;
      default: return <Badge className="bg-slate-500 hover:bg-slate-600">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes("laptop") || cat.includes("computer")) return <Laptop className="w-8 h-8 text-primary" />;
    if (cat.includes("phone") || cat.includes("mobile")) return <Smartphone className="w-8 h-8 text-primary" />;
    if (cat.includes("software") || cat.includes("license")) return <ShieldCheck className="w-8 h-8 text-primary" />;
    return <Monitor className="w-8 h-8 text-primary" />;
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
            <Monitor size={16} />
            My Org
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Asset Management
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Track and manage company hardware, software licenses, and equipment.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search assets..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button className="shrink-0 gap-2 shadow-md hover:shadow-lg transition-all">
            <Plus className="w-4 h-4" />
            Add Asset
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Assets", value: assets.length, color: "text-primary" },
          { label: "Available", value: assets.filter(a => a.status === 'Available').length, color: "text-green-500" },
          { label: "Assigned", value: assets.filter(a => a.status === 'Assigned').length, color: "text-blue-500" },
          { label: "In Maintenance", value: assets.filter(a => a.status === 'Maintenance').length, color: "text-amber-500" },
        ].map((stat, i) => (
          <Card key={i} className="border-border/50 shadow-sm">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <h3 className={`text-3xl font-bold mt-2 ${stat.color}`}>{loading ? "-" : stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Assets Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed border-border flex flex-col items-center">
          <Monitor className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">No assets found</h3>
          <p className="text-muted-foreground mt-1 mb-6">You haven't added any company assets yet.</p>
          <Button variant="outline" className="gap-2">
            <Plus className="w-4 h-4" /> Add Your First Asset
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAssets.map((asset) => (
            <Card key={asset.id} className="group overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-all hover:border-primary/20 flex flex-col">
              <CardContent className="p-0 flex flex-col h-full">
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center shrink-0 border border-border/50">
                      {getCategoryIcon(asset.category)}
                    </div>
                    {getStatusBadge(asset.status)}
                  </div>

                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                    {asset.name}
                  </h3>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Tag className="w-4 h-4 shrink-0" />
                      <span>{asset.category}</span>
                    </div>
                    {asset.serialNumber && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono bg-muted/30 px-2 py-1 rounded w-fit">
                        <span className="text-[10px] uppercase tracking-wider">SN:</span> {asset.serialNumber}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="bg-muted/30 px-6 py-4 flex flex-col gap-2 border-t border-border/50 mt-auto">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Assignment</span>
                  {asset.assignedTo ? (
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                        {asset.assignedTo.firstName[0]}{asset.assignedTo.lastName[0]}
                      </div>
                      <span className="text-sm font-medium">{asset.assignedTo.firstName} {asset.assignedTo.lastName}</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground italic">Unassigned</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
