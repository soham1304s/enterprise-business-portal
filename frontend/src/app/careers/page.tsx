"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { hrService } from "@/services/hrService";
import { motion } from "framer-motion";
import { MapPin, Building, Briefcase, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { DashboardTopbar } from "@/components/layout/DashboardTopbar";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";

export default function CareersPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchJobs = async () => {
      try {
        const data = await hrService.getJobs();
        setJobs(data);
      } catch (error) {
        console.error("Failed to fetch jobs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const content = (
    <>
      {/* Hero */}
      <section className={`${isAuthenticated ? 'pt-10 pb-12 rounded-2xl' : 'pt-32 pb-16 px-6'} relative overflow-hidden bg-muted/30`}>
        <div className="container mx-auto text-center max-w-3xl relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
          >
            Join our <span className="text-primary">mission.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            We're looking for passionate individuals to help us build the next generation of enterprise business software.
          </motion.p>
        </div>
      </section>

      {/* Job Board */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Open Positions</h2>
            <span className="bg-primary/10 text-primary font-semibold px-3 py-1 rounded-full text-sm">
              {jobs.length} Jobs
            </span>
          </div>

          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-10 text-muted-foreground">Loading open positions...</div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-10 border border-border rounded-xl bg-card">
                <p className="text-muted-foreground">No open positions at the moment. Check back later!</p>
              </div>
            ) : (
              jobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/careers/${job.id}`}>
                    <div className="group bg-card border border-border hover:border-primary/50 rounded-2xl p-6 transition-all shadow-sm hover:shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4 cursor-pointer">
                      <div>
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">{job.title}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center"><Building className="w-4 h-4 mr-1.5" /> {job.department}</span>
                          <span className="flex items-center"><MapPin className="w-4 h-4 mr-1.5" /> {job.location}</span>
                          <span className="flex items-center"><Briefcase className="w-4 h-4 mr-1.5" /> {job.type}</span>
                        </div>
                      </div>
                      <div className="flex items-center text-primary font-medium">
                        View Role <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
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
