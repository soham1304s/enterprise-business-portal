import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-5xl">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-6">About Business Portal</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our mission is to democratize enterprise software by providing startups and SMEs with an all-in-one ecosystem for their HR, Finance, CRM, and Marketing needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">The Ecosystem of the Future</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2026, we recognized that businesses were losing countless hours context-switching between dozens of disparate SaaS products.
                We built Business Services Portal to be the definitive "operating system" for modern businesses.
              </p>
              <ul className="space-y-3 font-medium">
                <li>🚀 10,000+ Active Businesses</li>
                <li>🌍 Global Remote Team</li>
                <li>🔒 Bank-grade Security</li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="left" delay={0.2} width="100%">
            <div className="aspect-video rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <div className="text-primary font-bold text-2xl tracking-widest uppercase opacity-50">Headquarters</div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
