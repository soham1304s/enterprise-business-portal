"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, UserCheck, Plus, Search, Mail, Edit, Trash2 } from "lucide-react";
import { employeeService } from "@/services/employeeService";

const COLORS = ['#8b5cf6', '#a78bfa', '#c4b5fd', '#ddd6fe'];

export default function EmployeesDashboard() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    try {
      const [empData, statData] = await Promise.all([
        employeeService.getEmployees(),
        employeeService.getStats()
      ]);
      setEmployees(empData);
      setStats(statData);
    } catch (error) {
      console.error("Failed to fetch employee data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: string) => {
    if(!confirm("Are you sure you want to delete this employee?")) return;
    try {
      await employeeService.deleteEmployee(id);
      fetchData();
    } catch (error) {
      console.error("Failed to delete employee", error);
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.firstName.toLowerCase().includes(search.toLowerCase()) ||
    emp.lastName.toLowerCase().includes(search.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(search.toLowerCase())
  );

  if (loading || !stats) {
    return <div className="p-10 text-center text-muted-foreground">Loading employee data...</div>;
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6">
          <Plus className="w-4 h-4 mr-2" /> Add Employee
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4" /> Total Employees
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center pt-4 pb-6">
            <Users className="w-12 h-12 mx-auto text-primary mb-2 opacity-80" />
            <p className="text-4xl font-black">{stats.totalEmployees}</p>
            <p className="text-xs text-muted-foreground mt-2">All employees in the organization</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <UserCheck className="w-4 h-4" /> Active Employees
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center pt-4 pb-6">
            <UserCheck className="w-12 h-12 mx-auto text-primary mb-2 opacity-80" />
            <p className="text-4xl font-black">{stats.activeEmployees}</p>
            <p className="text-xs text-muted-foreground mt-2">Currently active employees</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">Department Distribution</CardTitle>
          </CardHeader>
          <CardContent className="w-full p-0">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={stats.departmentDistribution}
                  innerRadius={0}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {stats.departmentDistribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden mt-8">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input 
              placeholder="Search employees..." 
              className="pl-9 bg-muted/50 border-none focus-visible:ring-1"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="text-primary border-primary hover:bg-primary/10">
             Download
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-primary text-primary-foreground text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-3 rounded-tl-lg">Employee</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 rounded-tr-lg text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground shrink-0">
                        {emp.firstName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{emp.firstName} {emp.lastName}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                          ID: {emp.employeeId} 
                          {emp.type !== 'N/A' && (
                            <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded text-[10px] font-medium uppercase tracking-wider">
                              {emp.type}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-muted-foreground hover:text-foreground cursor-pointer" title={emp.email}>
                      <Mail className="w-4 h-4" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground font-medium">
                    {emp.department}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full ${emp.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className="text-xs font-medium text-muted-foreground">{emp.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(emp.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                    No employees found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
