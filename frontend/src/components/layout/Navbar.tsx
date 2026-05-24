"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuthStore } from "@/store/useAuthStore";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const { isAuthenticated } = useAuthStore();
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isCareers = pathname.startsWith("/careers");

  // Hide Navbar completely on dashboard
  if (isDashboard) return null; 
  
  // Hide Navbar on careers pages IF authenticated (because we show the Dashboard layout instead)
  if (mounted && isCareers && isAuthenticated) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
              B
            </div>
            <span className="font-bold text-xl tracking-tight hidden md:block">Business Portal</span>
          </Link>


        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="hidden sm:flex items-center gap-2 border-l border-border pl-4 ml-2">
            {!mounted ? (
              <div className="w-[180px] h-10 flex items-center justify-center">
                 {/* Placeholder to prevent layout shift */}
              </div>
            ) : isAuthenticated ? (
              <Link href="/dashboard">
                <Button className="font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="font-semibold">Log In</Button>
                </Link>
                <Link href="/register">
                  <Button className="font-semibold bg-foreground text-background hover:bg-foreground/90 rounded-full px-6">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
          
          <button 
            className="sm:hidden p-2 text-muted-foreground hover:bg-muted rounded-md"
            onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
          >
            {isMegaMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {isMegaMenuOpen && (
        <div className="sm:hidden border-t border-border bg-background p-4 flex flex-col gap-4 shadow-xl absolute top-full left-0 right-0">
            {!mounted ? null : isAuthenticated ? (
              <Link href="/dashboard" onClick={() => setIsMegaMenuOpen(false)}>
                <Button className="w-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <div className="flex flex-col gap-2">
                <Link href="/login" onClick={() => setIsMegaMenuOpen(false)}>
                  <Button variant="outline" className="w-full font-semibold">Log In</Button>
                </Link>
                <Link href="/register" onClick={() => setIsMegaMenuOpen(false)}>
                  <Button className="w-full font-semibold bg-foreground text-background hover:bg-foreground/90">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
        </div>
      )}
    </nav>
  );
};
