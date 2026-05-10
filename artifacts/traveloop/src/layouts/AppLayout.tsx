import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Map, Users, User, Compass, LogOut,
  Bell, ChevronDown, Shield, Menu, X, Sparkles
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "My Trips", path: "/trips", icon: Map },
  { name: "AI Planner", path: "/ai-planner", icon: Sparkles },
  { name: "Community", path: "/community", icon: Users },
  { name: "Profile", path: "/profile", icon: User },
  { name: "Admin", path: "/admin", icon: Shield },
];

export function AppLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pageTitle = (() => {
    const p = location.pathname;
    if (p === "/dashboard") return "Dashboard";
    if (p === "/trips") return "My Trips";
    if (p === "/trips/new") return "New Trip";
    if (p.includes("/itinerary")) return "Itinerary";
    if (p.includes("/budget")) return "Budget";
    if (p.includes("/checklist")) return "Checklist";
    if (p.includes("/notes")) return "Notes";
    if (p === "/community") return "Community";
    if (p === "/ai-planner") return "AI Planner";
    if (p === "/profile") return "Profile";
    if (p === "/admin") return "Admin";
    return "Traveloop";
  })();

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-border flex-shrink-0">
        <Compass className="w-5 h-5 text-primary mr-2.5 flex-shrink-0" />
        <span className="font-bold text-base tracking-tight text-white">Traveloop</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="text-xs text-muted-foreground uppercase tracking-widest px-3 mb-2 font-medium">Navigation</p>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== "/dashboard" && location.pathname.startsWith(item.path));
          const isAI = item.path === "/ai-planner";
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium group relative overflow-hidden ${
                isActive
                  ? "bg-primary/15 text-primary border border-primary/20 shadow-[0_0_24px_rgba(139,92,246,0.12)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-white border border-transparent"
              }`}
              data-testid={`nav-${item.path.replace("/", "").replace("-", "")}`}
            >
              <item.icon className={`w-4 h-4 transition-colors flex-shrink-0 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"}`} />
              <span className="flex-1">{item.name}</span>
              {isAI && !isActive && (
                <span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-medium leading-none">AI</span>
              )}
              {isActive && <motion.div layoutId="navIndicator" className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="p-3 border-t border-border flex-shrink-0">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg mb-1">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
            {(user?.name?.[0] || "U").toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">{user?.name || "Traveler"}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email || ""}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          data-testid="button-logout"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-56 bg-card/90 backdrop-blur-md border-r border-border flex-col z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 z-30"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -224 }}
              animate={{ x: 0 }}
              exit={{ x: -224 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lg:hidden fixed inset-y-0 left-0 w-56 bg-card/95 backdrop-blur-md border-r border-border flex flex-col z-40"
            >
              <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-3 text-muted-foreground hover:text-white">
                <X className="w-4 h-4" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="h-14 sticky top-0 z-10 flex items-center justify-between px-5 border-b border-border bg-card/70 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-muted-foreground hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm font-semibold text-white">{pageTitle}</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/ai-planner"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
              data-testid="topbar-ai-planner"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI Planner
            </Link>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-colors relative" data-testid="button-notifications">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-primary" />
            </button>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border hover:border-primary/40 hover:bg-white/5 transition-colors cursor-pointer" data-testid="topbar-user">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                {(user?.name?.[0] || "U").toUpperCase()}
              </div>
              <span className="text-xs text-muted-foreground hidden sm:block">{user?.name || "Traveler"}</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 p-5 lg:p-7 overflow-x-hidden">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
