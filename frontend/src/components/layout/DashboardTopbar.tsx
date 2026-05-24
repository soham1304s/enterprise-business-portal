"use client";

import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";
import { NotificationBell } from "./NotificationBell";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu } from "lucide-react";

export const DashboardTopbar = () => {
  const { user } = useAuthStore();
  const { toggleMobileSidebar } = useUIStore();

  return (
    <div className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between md:justify-end px-4 md:px-6 sticky top-0 z-30">
      <div className="flex md:hidden items-center">
        <button 
          onClick={toggleMobileSidebar}
          className="p-2 rounded-md hover:bg-muted text-muted-foreground"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <NotificationBell />
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm ml-2">
          {user?.firstName?.charAt(0) || "U"}
        </div>
      </div>
    </div>
  );
};
