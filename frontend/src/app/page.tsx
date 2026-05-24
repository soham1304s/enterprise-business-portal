"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ArrowRight, BarChart3, Briefcase, Calculator, MessageSquare, ShieldCheck, Zap } from "lucide-react";

const SERVICES = [
  {
    title: "HR & Recruitment",
    description: "End-to-end recruitment, payroll solutions, and employee management.",
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    color: "bg-primary/10 border-primary/20",
    delay: 0.1
  },
  {
    title: "Finance & Compliance",
    description: "GST registration, tax consultation, and automated invoice tracking.",
    icon: <Calculator className="w-8 h-8 text-emerald-500" />,
    color: "bg-emerald-500/10 border-emerald-500/20",
    delay: 0.2
  },
  {
    title: "CRM & Sales Pipeline",
    description: "Capture leads, track customer history, and manage sales workflows.",
    icon: <BarChart3 className="w-8 h-8 text-blue-500" />,
    color: "bg-blue-500/10 border-blue-500/20",
    delay: 0.3
  },
  {
    title: "AI Chatbot Automation",
    description: "Qualify leads 24/7 with advanced OpenAI integrated chatbots.",
    icon: <MessageSquare className="w-8 h-8 text-purple-500" />,
    color: "bg-purple-500/10 border-purple-500/20",
    delay: 0.4
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] mix-blend-screen" />
          <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-purple-500/20 blur-[120px] mix-blend-screen" />
        </div>

        <div className="container mx-auto px-6 text-center max-w-5xl">
          <ScrollReveal direction="up" delay={0.1} width="100%">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border text-sm font-medium mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              Introducing the Ultimate Enterprise Platform
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2} width="100%">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Manage your entire business in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">one ecosystem.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3} width="100%">
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              HR | Marketing | Finance | CRM | AI Automation. The only premium SaaS platform your startup will ever need to scale operations efficiently.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.4} width="100%">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-full shadow-[0_0_40px_-10px_rgba(108,99,255,0.5)] transition-all hover:scale-105">
                  Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 hover:bg-muted/50 transition-all">
                  Sign In to Dashboard
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 border-y border-border bg-muted/10 backdrop-blur-md">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border/50 text-center">
            {[
              { label: "Active Businesses", value: "10,000+" },
              { label: "Leads Generated", value: "5M+" },
              { label: "Invoices Processed", value: "$500M+" },
              { label: "Uptime SLA", value: "99.99%" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center space-y-2">
                <h3 className="text-3xl md:text-4xl font-black text-foreground">{stat.value}</h3>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-24 md:py-32 relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <ScrollReveal direction="up" width="100%">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to <span className="text-primary">scale</span></h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Stop switching between 10 different tools. We've consolidated the most powerful business modules into one unified platform.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, index) => (
              <ScrollReveal key={index} direction="up" delay={service.delay} width="100%">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`h-full p-8 rounded-3xl border ${service.color} bg-background/50 backdrop-blur-xl shadow-lg transition-all group`}
                >
                  <div className="mb-6 p-4 bg-background rounded-2xl w-16 h-16 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI Feature Highlight */}
      <section className="py-24 bg-card border-y border-border overflow-hidden relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <ScrollReveal direction="right">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 text-sm font-bold tracking-wide uppercase">
                  <Zap className="w-4 h-4" /> Next-Gen AI
                </div>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  Your business never sleeps. Neither does your AI Assistant.
                </h2>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.2}>
                <p className="text-lg text-muted-foreground">
                  Our integrated AI chatbot automatically engages with your website visitors, answers their FAQs, and actively collects their contact information to push directly into your CRM Pipeline.
                </p>
              </ScrollReveal>
              <ScrollReveal direction="right" delay={0.3}>
                <ul className="space-y-4">
                  {[
                    "Zero-latency automated responses",
                    "Seamless CRM integration",
                    "Multi-language support"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium">
                      <ShieldCheck className="w-5 h-5 text-green-500" /> {feature}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
            
            <div className="relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-3xl blur-3xl -z-10" />
               <ScrollReveal direction="left" delay={0.2} width="100%">
                 <div className="bg-background border border-border rounded-3xl p-6 shadow-2xl relative">
                    {/* Mock Chat UI */}
                    <div className="space-y-4">
                      <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
                        <div className="bg-muted p-4 rounded-2xl rounded-tl-sm text-sm">
                          I'm interested in your HR Services.
                        </div>
                      </div>
                      <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
                        <div className="w-8 h-8 rounded-full bg-primary shrink-0" />
                        <div className="bg-primary text-primary-foreground p-4 rounded-2xl rounded-tr-sm text-sm">
                          I can absolutely help with that! Could I please get your name and email so our HR team can reach out?
                        </div>
                      </div>
                      <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full bg-muted shrink-0" />
                        <div className="bg-muted p-4 rounded-2xl rounded-tl-sm text-sm">
                          John Doe, john@example.com
                        </div>
                      </div>
                      
                      {/* CRM Auto-action Notification */}
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center gap-3 text-sm text-green-700 dark:text-green-400 font-medium"
                      >
                        <ShieldCheck className="w-5 h-5 shrink-0" />
                        New Lead "John Doe" automatically saved to CRM Pipeline!
                      </motion.div>
                    </div>
                 </div>
               </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <ScrollReveal direction="up" width="100%">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to transform your business?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of modern companies using our platform to automate, manage, and scale their operations.
            </p>
            <Link href="/register">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-xl transition-transform hover:scale-105">
                Start your free trial today
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
      
    </div>
  );
}
