"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { loadRazorpay } from "@/lib/loadRazorpay";
import api from "@/services/api";

const generateReceiptId = (name: string) => `receipt_plan_${name}_${Date.now()}`;

export default function PricingPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const plans = [
    {
      name: "Starter",
      price: 49,
      description: "Perfect for small teams getting started.",
      features: ["Basic CRM Pipeline", "Up to 3 HR Postings", "Standard Support", "5 Team Members"],
      color: "border-border"
    },
    {
      name: "Enterprise",
      price: 199,
      description: "For scaling businesses requiring advanced automation.",
      features: ["Advanced CRM + AI Chatbot", "Unlimited HR Postings", "Automated Invoicing", "Unlimited Team Members", "Priority 24/7 Support"],
      color: "border-primary shadow-[0_0_40px_-15px_rgba(108,99,255,0.5)]",
      popular: true
    }
  ];

  const handleSubscribe = async (plan: typeof plans[0]) => {
    if (!user) {
      router.push("/login");
      return;
    }

    try {
      setLoadingPlan(plan.name);
      
      const isLoaded = await loadRazorpay();
      if (!isLoaded) {
        alert("Razorpay SDK failed to load. Are you online?");
        setLoadingPlan(null);
        return;
      }

      // 1. Create order on backend
      const orderResponse = await api.post("/payment/order", {
        amount: plan.price,
        currency: "USD",
        receipt: generateReceiptId(plan.name)
      });

      const orderData = orderResponse.data;

      // 2. Initialize Razorpay
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Business Services Portal",
        description: `${plan.name} Subscription`,
        order_id: orderData.id,
        handler: async function (response: any) {
          // 3. Verify Payment on Backend
          try {
            await api.post("/payment/verify", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            alert("Payment Successful! Welcome to the " + plan.name + " plan.");
            router.push("/dashboard");
          } catch (error) {
            console.error(error);
            alert("Payment verification failed.");
          }
        },
        prefill: {
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          contact: "9999999999"
        },
        theme: {
          color: "#6C63FF"
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error("Error initiating payment", error);
      alert("Something went wrong initializing the payment gateway.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="pt-32 container mx-auto px-6 max-w-5xl">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-6">Simple, transparent pricing</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              No hidden fees. Pay only for the tools your business needs to scale.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 0.2} width="100%">
              <div className={`relative p-8 rounded-3xl border bg-card ${plan.color}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                <div className="mb-8">
                  <span className="text-5xl font-black">${plan.price}</span>
                  <span className="text-muted-foreground font-medium">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-medium">
                      <Check className="w-5 h-5 text-green-500 shrink-0" /> {feat}
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary' : 'bg-muted text-foreground hover:bg-muted/80'}`} 
                  size="lg"
                  onClick={() => handleSubscribe(plan)}
                  disabled={loadingPlan === plan.name}
                >
                  {loadingPlan === plan.name ? <Loader2 className="w-5 h-5 animate-spin" /> : "Subscribe Now"}
                </Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
