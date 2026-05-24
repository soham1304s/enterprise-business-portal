"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Calculator,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileText,
  Megaphone,
  Rocket,
  User,
  UserCircle,
  ChevronDown,
  ChevronUp,
  Pin,
  ListTodo,
  Database,
  Send,
  Contact,
  Network,
  FolderOpen,
  Monitor
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { isMobileSidebarOpen, setMobileSidebar } = useUIStore();
  const [collapsed, setCollapsed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Close mobile sidebar when route changes
  useEffect(() => {
    setMobileSidebar(false);
  }, [pathname, setMobileSidebar]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const menuGroups = [
    {
      title: "MAIN",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
        { name: "CRM & Leads", href: "/dashboard/crm", icon: <Users size={20} /> },
        { name: "Finance", href: "/dashboard/finance", icon: <Calculator size={20} /> },
        { name: "Support Tickets", href: "/dashboard/support", icon: <MessageSquare size={20} /> },
        { name: "My Profile", href: "/dashboard/profile", icon: <UserCircle size={20} /> },
        { name: "Marketing", href: "/dashboard/marketing", icon: <Megaphone size={20} /> },
        { name: "Careers", href: "/careers", icon: <Rocket size={20} /> },
      ]
    },
    {
      title: "HIRING SUITE",
      items: [
        { name: "Jobs", href: "/dashboard/hr", icon: <Briefcase size={20} /> },
        { name: "Talent Pool", href: "/dashboard/hr/talent", icon: <User size={20} /> },
        { name: "Bench Pool", href: "/dashboard/hr/bench", icon: <Pin size={20} /> },
        { name: "My Submission", href: "/dashboard/hr/submissions", icon: <ListTodo size={20} /> },
        { name: "Zive-X", href: "/dashboard/hr/zive-x", icon: <Database size={20} />, badge: "BETA" },
        { name: "My Invites", href: "/dashboard/hr/invites", icon: <Send size={20} /> },
      ]
    },
    {
      title: "MY ORG",
      items: [
        { name: "Employee Directory", href: "/dashboard/employees", icon: <Contact size={20} /> },
        { name: "Org Chart", href: "/dashboard/org-chart", icon: <Network size={20} />, badge: "BETA" },
        { name: "Documents", href: "/dashboard/documents", icon: <FolderOpen size={20} /> },
        { name: "Assets", href: "/dashboard/assets", icon: <Monitor size={20} /> },
      ]
    }
  ];

  const adminLinks = [
    { name: "Admin Panel", href: "/dashboard/admin", icon: <ShieldCheck size={20} /> },
    { name: "Blog CMS", href: "/dashboard/admin/blog", icon: <FileText size={20} /> },
  ];

  return (
    <>
      {/* Mobile Sidebar Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setMobileSidebar(false)}
        />
      )}

      <aside
        className={`bg-card border-r border-border h-[100dvh] flex flex-col transition-transform duration-300 z-50 
          ${collapsed ? "w-20" : "w-64"} 
          fixed md:sticky top-0 left-0
          ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="h-20 flex items-center justify-between px-4 border-b border-border">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2 overflow-hidden whitespace-nowrap">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-lg">X</span>
              </div>
              <span className="font-bold text-lg tracking-tight text-foreground truncate">
                Portal Admin
              </span>
            </Link>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0 mx-auto">
              <span className="text-white font-bold text-lg">X</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-md hover:bg-muted text-muted-foreground ${collapsed ? "hidden" : "block"}`}
          >
            <ChevronLeft size={20} />
          </button>
        </div>

        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground mx-auto mt-4"
          >
            <ChevronRight size={20} />
          </button>
        )}

        <div className="flex-1 py-6 px-3 overflow-y-auto space-y-4">
          
          {menuGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <div className="px-3 mt-4 mb-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      } ${collapsed ? "justify-center" : ""}`}
                    title={collapsed ? item.name : undefined}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      {!collapsed && <span>{item.name}</span>}
                    </div>
                    {!collapsed && item.badge && (
                      <span className="bg-[#e74c3c] text-white text-[10px] font-bold px-1.5 py-0.5 rounded leading-none">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}

          {user?.role === 'SUPER_ADMIN' && (
            <div className="space-y-1 pt-2">
              <div className="pt-2 pb-2">
                <p className="px-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Super Admin
                </p>
              </div>
              {adminLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                      ? "bg-primary text-primary-foreground font-medium shadow-md"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      } ${collapsed ? "justify-center" : ""}`}
                    title={collapsed ? link.name : undefined}
                  >
                    {link.icon}
                    {!collapsed && <span>{link.name}</span>}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border">
          {!collapsed && user && (
            <div className="mb-4 px-2">
              <p className="text-sm font-medium truncate">{user.firstName} {user.lastName}</p>
              <p className="text-xs text-muted-foreground truncate capitalize">{user.role.replace('_', ' ')}</p>
            </div>
          )}

          <div className="mb-1">
            <button
              onClick={() => {
                if (collapsed) setCollapsed(false);
                setSettingsOpen(!settingsOpen);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                settingsOpen || pathname.startsWith("/dashboard/settings")
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              } ${collapsed ? "justify-center" : ""}`}
              title={collapsed ? "Settings" : undefined}
            >
              <div className="flex items-center gap-3">
                <Settings size={20} />
                {!collapsed && <span>Settings</span>}
              </div>
              {!collapsed && (
                settingsOpen || pathname.startsWith("/dashboard/settings") ? <ChevronUp size={16} /> : <ChevronDown size={16} />
              )}
            </button>
            
            {!collapsed && (settingsOpen || pathname.startsWith("/dashboard/settings")) && (
              <div className="mt-1 ml-4 pl-4 space-y-1 flex flex-col py-2">
                <Link
                  href="/dashboard/settings/holidays"
                  className={`text-sm py-2 px-3 transition-colors ${
                    pathname === "/dashboard/settings/holidays"
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Official Holidays
                </Link>
                <Link
                  href="/dashboard/settings/organization"
                  className={`text-sm py-2 px-3 transition-colors ${
                    pathname === "/dashboard/settings/organization"
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Organization Profile
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors ${collapsed ? "justify-center" : ""}`}
            title={collapsed ? "Logout" : undefined}
          >
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
