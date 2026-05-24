import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function TestimonialsPage() {
  const testimonials = [
    { name: "Sarah Jenkins", role: "CEO at TechStart", quote: "This portal completely eliminated our need for 5 separate subscriptions. The integrated CRM and HR pipeline saved us 20 hours a week." },
    { name: "Marcus Rossi", role: "Head of Marketing", quote: "The AI Chatbot generated 40% more leads in its first month than our previous solution. Incredible ecosystem." },
    { name: "Emily Chen", role: "Finance Director", quote: "Invoicing is seamless. Being able to track outstanding payments alongside client CRM records is a game changer." },
    { name: "David Wu", role: "Founder at Nova", quote: "The most beautiful B2B SaaS platform we've ever used. The entire team actually enjoys logging in." }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-6xl">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-6">Loved by industry leaders</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See what scaling startups and massive enterprises have to say about the Business Services Portal.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.1} width="100%">
              <div className="p-8 border border-border bg-card rounded-3xl h-full flex flex-col justify-between">
                <p className="text-lg font-medium leading-relaxed italic mb-8">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
