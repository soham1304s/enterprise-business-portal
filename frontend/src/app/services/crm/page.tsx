import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Bot, CheckCircle } from "lucide-react";

export default function CRMServicePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <ScrollReveal width="100%">
            <div className="inline-block p-4 rounded-2xl bg-blue-500/10 text-blue-500 mb-6">
              <Users className="w-12 h-12" />
            </div>
            <h1 className="text-5xl font-extrabold mb-6">CRM & AI Automation</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Convert visitors into clients. Our visual Kanban pipeline and integrated AI Chatbot work together to qualify leads 24/7.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/register"><Button size="lg" className="rounded-full px-8 bg-blue-600 hover:bg-blue-700 text-white">Setup CRM</Button></Link>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <ScrollReveal direction="right" width="100%">
            <div className="p-8 border border-border bg-card rounded-3xl h-full">
              <Bot className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Features</h3>
              <ul className="space-y-4">
                {["Visual Kanban Pipeline", "Automated Lead Capture", "OpenAI Chatbot Widget", "Lead Scoring", "Task Management"].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground font-medium">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="left" delay={0.2} width="100%">
            <div className="aspect-square md:aspect-auto h-full rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex flex-col items-center justify-center p-8 text-center border border-blue-500/20 shadow-2xl">
              <h3 className="text-3xl font-bold mb-4">AI that actually works.</h3>
              <p className="text-muted-foreground">Our Chatbot doesn't just answer questions. It asks for the user's email and securely saves them as a Lead directly in your CRM pipeline.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
