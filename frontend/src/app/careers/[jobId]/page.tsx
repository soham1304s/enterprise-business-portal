"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { hrService } from "@/services/hrService";
import { useAuthStore } from "@/store/useAuthStore";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, MapPin, Building, Briefcase, DollarSign, UploadCloud } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function JobDetailsPage() {
  const { jobId } = useParams();
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    setMounted(true);
    const fetchJob = async () => {
      try {
        const data = await hrService.getJobById(jobId as string);
        setJob(data);
      } catch (error) {
        console.error("Failed to fetch job", error);
      } finally {
        setLoading(false);
      }
    };
    if (jobId) fetchJob();
  }, [jobId]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    
    setApplying(true);
    try {
      const formData = new FormData();
      formData.append("userId", user?.id || "");
      if (file) {
        formData.append("resume", file);
      }
      
      await hrService.applyToJob(jobId as string, formData);
      setSuccess(true);
    } catch (error) {
      console.error("Failed to apply", error);
      alert("Failed to submit application. Please try again.");
    } finally {
      setApplying(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background pt-32 text-center text-muted-foreground">Loading job details...</div>;
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-background pt-32 text-center">
        <h1 className="text-3xl font-bold mb-4">Job Not Found</h1>
        <Link href="/careers"><Button>Back to Careers</Button></Link>
      </div>
    );
  }

  const content = (
    <div className={`container mx-auto max-w-5xl ${isAuthenticated ? 'py-2' : 'px-6 pt-32 pb-16'}`}>
      <Link href="/careers" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to all jobs
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold tracking-tight mb-4">{job.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pb-8 border-b border-border">
              <span className="flex items-center"><Building className="w-4 h-4 mr-1.5" /> {job.department}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {job.location}</span>
              <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5" /> {job.type}</span>
              {job.salary && <span className="flex items-center"><DollarSign className="w-4 h-4 mr-1.5" /> {job.salary}</span>}
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-semibold mb-4">About the role</h2>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                {job.description}
              </p>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <Card className={`border-border shadow-xl sticky ${isAuthenticated ? 'top-24' : 'top-32'}`}>
            <CardHeader>
              <CardTitle className="text-xl">Apply for this position</CardTitle>
            </CardHeader>
            <CardContent>
              {success ? (
                <div className="bg-green-500/10 text-green-600 dark:text-green-400 p-4 rounded-xl text-center">
                  <h3 className="font-bold mb-1">Application Submitted!</h3>
                  <p className="text-sm">We'll be in touch with you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  {!isAuthenticated && (
                    <div className="bg-muted p-4 rounded-lg text-sm text-center mb-4">
                      You need to be logged in to apply.
                      <div className="mt-2">
                        <Link href="/login"><Button type="button" size="sm" variant="outline" className="w-full">Sign In</Button></Link>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <Label htmlFor="resume">Resume/CV</Label>
                    <label htmlFor="resume" className="block border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/20">
                      <UploadCloud className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <span className="text-sm text-muted-foreground">
                        {file ? file.name : "Click to upload file (PDF, Docx)"}
                      </span>
                      <Input 
                        id="resume" 
                        type="file" 
                        className="hidden" 
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                      />
                    </label>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-white" 
                    disabled={applying || !isAuthenticated}
                  >
                    {applying ? "Submitting..." : "Submit Application"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );

  if (!mounted) return null;

  if (isAuthenticated) {
    return (
      <div className="flex min-h-screen bg-muted/20">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <DashboardTopbar />
          <main className="flex-1 overflow-x-hidden p-6 md:p-8">
            {content}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {content}
    </div>
  );
}
