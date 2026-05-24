import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Briefcase, FileText, CheckCircle } from "lucide-react";

export default function HRServicePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <ScrollReveal width="100%">
            <div className="inline-block p-4 rounded-2xl bg-primary/10 text-primary mb-6">
              <Briefcase className="w-12 h-12" />
            </div>
            <h1 className="text-5xl font-extrabold mb-6">HR & Recruitment Module</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Streamline your hiring workflow. Post jobs, track candidates, and manage payroll all within your business ecosystem.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/register"><Button size="lg" className="rounded-full px-8">Start Hiring</Button></Link>
              <Link href="/careers"><Button size="lg" variant="outline" className="rounded-full px-8">View Public Job Board</Button></Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <ScrollReveal direction="right" width="100%">
            <div className="p-8 border border-border bg-card rounded-3xl h-full">
              <FileText className="w-10 h-10 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4">Features</h3>
              <ul className="space-y-4">
                {["Public Job Postings", "Resume Uploads", "Candidate Tracking", "Interview Scheduling", "Payroll Automation"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="left" delay={0.2} width="100%">
            <div className="aspect-square md:aspect-auto h-full rounded-3xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex flex-col items-center justify-center p-8 text-center border border-primary/20 shadow-2xl">
              <h3 className="text-3xl font-bold mb-4">Stop juggling PDFs.</h3>
              <p className="text-muted-foreground">Our internal HR Dashboard gives your team complete visibility over the entire talent acquisition pipeline.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
