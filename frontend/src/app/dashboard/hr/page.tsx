"use client";

import { useEffect, useState, useCallback } from "react";
import { hrService } from "@/services/hrService";
import { useAuthStore } from "@/store/useAuthStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users, MapPin, Building, Briefcase, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function HrDashboard() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuthStore();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", description: "", department: "", location: "", salary: "", type: "Full-Time" });

  const [viewingJob, setViewingJob] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);

  const fetchJobs = useCallback(async () => {
    try {
      const data = await hrService.getJobs();
      setJobs(data);
    } catch (error) {
      console.error("Failed to fetch jobs", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [isAuthenticated, fetchJobs]);

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await hrService.createJob({ ...newJob, employerId: user?.id });
      setIsPostModalOpen(false);
      setNewJob({ title: "", description: "", department: "", location: "", salary: "", type: "Full-Time" });
      fetchJobs();
    } catch (error) {
      console.error("Failed to post job", error);
    }
  };

  const handleViewCandidates = async (job: any) => {
    setViewingJob(job);
    setLoadingCandidates(true);
    try {
      const data = await hrService.getJobApplications(job.id);
      setCandidates(data);
    } catch (error) {
      console.error("Failed to fetch candidates", error);
    } finally {
      setLoadingCandidates(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">HR & Recruitment</h1>
          <p className="text-muted-foreground mt-1">Manage job postings and review candidate applications.</p>
        </div>
        <Dialog open={isPostModalOpen} onOpenChange={setIsPostModalOpen}>
          <DialogTrigger render={<Button className="bg-primary text-white hover:bg-primary/90" />}>
            <Plus className="w-4 h-4 mr-2" /> Post New Job
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Post New Job</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreateJob} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input id="department" value={newJob.department} onChange={e => setNewJob({...newJob, department: e.target.value})} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salary">Salary Range</Label>
                  <Input id="salary" placeholder="$80k - $100k" value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Job Description</Label>
                <Textarea id="description" rows={4} value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} required />
              </div>
              <Button type="submit" className="w-full">Post Job</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <div className="text-center text-muted-foreground py-10">Loading jobs...</div>
        ) : jobs.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Briefcase className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
              <h3 className="text-xl font-medium">No Active Jobs</h3>
              <p className="text-muted-foreground text-sm mt-1 mb-4">You haven't posted any jobs yet.</p>
              <Button variant="outline">Create your first job</Button>
            </CardContent>
          </Card>
        ) : (
          jobs.map(job => (
            <Card key={job.id} className="border-border shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold">{job.title}</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded uppercase">
                      {job.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <span className="flex items-center"><Building className="w-3.5 h-3.5 mr-1" /> {job.department}</span>
                    <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {job.location}</span>
                    <span className="flex items-center"><Briefcase className="w-3.5 h-3.5 mr-1" /> {job.type}</span>
                    {job.salary && <span>{job.salary}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-border">
                  <div className="flex flex-col items-center px-4 md:border-r border-border">
                    <span className="text-2xl font-bold text-primary">{job._count?.applications || 0}</span>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Applicants</span>
                  </div>
                  
                  <Dialog open={viewingJob?.id === job.id} onOpenChange={(open) => !open && setViewingJob(null)}>
                    <DialogTrigger render={<Button variant="outline" className="flex-1 md:flex-none" onClick={() => handleViewCandidates(job)} />}>
                      View Candidates
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Candidates for {job.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        {loadingCandidates ? (
                          <div className="text-center text-muted-foreground py-8">Loading candidates...</div>
                        ) : candidates.length === 0 ? (
                          <div className="text-center text-muted-foreground py-8 border-2 border-dashed border-border rounded-lg">No applications yet.</div>
                        ) : (
                          candidates.map((c: any) => (
                            <div key={c.id} className="p-4 border border-border rounded-lg flex justify-between items-center bg-muted/20">
                              <div>
                                <h4 className="font-bold">{c.user?.firstName} {c.user?.lastName}</h4>
                                <div className="text-sm text-muted-foreground flex gap-3 mt-1">
                                  <span>{c.user?.email}</span>
                                  {c.user?.phone && <span>{c.user?.phone}</span>}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">
                                  Applied: {new Date(c.appliedAt).toLocaleDateString()}
                                </div>
                              </div>
                              <a href={c.resumeUrl} target="_blank" rel="noopener noreferrer">
                                <Button variant="outline" size="sm" className="gap-2">
                                  <Download className="w-4 h-4" /> Resume
                                </Button>
                              </a>
                            </div>
                          ))
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
