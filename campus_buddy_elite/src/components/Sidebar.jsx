import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  MessageSquare, 
  CalendarCheck, 
  GraduationCap, 
  Building2, 
  Bell, 
  Map as MapIcon, 
  Settings, 
  LogOut 
} from "lucide-react";
import { cn } from "../lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: MessageSquare, label: "AI Chat", path: "/ai-chat" },
  { icon: CalendarCheck, label: "Attendance", path: "/attendance" },
  { icon: GraduationCap, label: "Marks", path: "/marks" },
  { icon: Building2, label: "Hostel", path: "/hostel" },
  { icon: Bell, label: "Reminders", path: "/reminders" },
  { icon: MapIcon, label: "Campus Map", path: "/campus-map" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-[280px] glass-card border-r border-white/10 flex flex-col h-full z-20">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <div className="w-6 h-6 border-2 border-white rounded-sm rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
        <span className="text-xl font-bold tracking-tight text-white italic">
          Campus<span className="text-primary not-italic">Buddy</span>
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link to={item.path} key={item.label}>
              <motion.div
                whileHover={{ x: 5 }}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-xl transition-all cursor-pointer group mb-1",
                  isActive 
                    ? "bg-primary/10 border border-primary/20" 
                    : "hover:bg-white/5 border border-transparent"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary" : "text-slate-400 group-hover:text-primary"
                )} />
                <span className={cn(
                  "text-sm font-medium transition-colors",
                  isActive ? "text-white font-semibold" : "text-slate-400 group-hover:text-white"
                )}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary shadow-glow-olive-strong"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/5">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
          <div className="w-10 h-10 rounded-full border border-primary/50 overflow-hidden bg-surface flex items-center justify-center">
            <span className="text-xs font-bold text-primary">AR</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate text-glow-olive">Ankan Roy</p>
            <p className="text-[10px] text-slate-400 truncate uppercase tracking-tighter">ID: 2024CS01</p>
          </div>
          <LogOut className="w-5 h-5 text-slate-400 hover:text-red-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </aside>
  );
};
