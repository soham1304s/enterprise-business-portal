import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <ScrollReveal direction="right" width="100%">
            <h1 className="text-5xl font-extrabold mb-6">Let's talk about your business.</h1>
            <p className="text-xl text-muted-foreground mb-12">
              Whether you need a custom enterprise plan or have questions about our modules, our expert team is here to help.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-xl"><MapPin className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-lg">Global Headquarters</h3>
                  <p className="text-muted-foreground">1 Enterprise Way, Suite 100<br/>San Francisco, CA 94105</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-xl"><Phone className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-lg">Direct Line</h3>
                  <p className="text-muted-foreground">+1 (800) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 text-primary rounded-xl"><Mail className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-bold text-lg">Email Support</h3>
                  <p className="text-muted-foreground">hello@business-services-portal.com</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={0.2} width="100%">
            <div className="p-8 border border-border bg-card rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Work Email</label>
                  <Input type="email" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">How can we help?</label>
                  <Textarea placeholder="Tell us about your requirements..." className="h-32" />
                </div>
                <Button className="w-full h-12 text-lg">Send Message</Button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
