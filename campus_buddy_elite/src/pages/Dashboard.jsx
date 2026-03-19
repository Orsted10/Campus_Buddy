import React from "react";
import { motion } from "framer-motion";
import { Sidebar } from "../components/Sidebar";
import { GlassCard } from "../components/GlassCard";
import { Decorative3D } from "../components/Decorative3D";
import { cn } from "../lib/utils";
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Calendar, 
  FileText, 
  Home, 
  Zap,
  TrendingUp,
  Brain,
  QrCode,
  MapPin,
  Cpu
} from "lucide-react";

export const Dashboard = () => {
  return (
    <div className="space-y-12">
      {/* Welcome Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-black tracking-tighter mb-4 shimmer-text italic uppercase">
          Morning, Chief Ankan
        </h1>
        <p className="text-slate-400 text-xl font-medium">
          Your campus ecosystem is <span className="text-primary font-bold">optimized</span> for peak performance.
        </p>
      </motion.section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: "Attendance Rate", value: "87.2%", icon: Calendar, color: "text-primary", growth: "+2.4%" },
          { label: "Pending Tasks", value: "03", icon: FileText, color: "text-white", sub: "Next major: Thursday" },
          { label: "Residential Unit", value: "402-B", icon: Home, color: "text-primary-light", sub: "North Wing Elite" },
          { label: "AI Tokens Used", value: "1,240", icon: Zap, color: "text-primary", sub: "Priority access enabled" }
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="h-full">
              <div className="flex justify-between items-start mb-8">
                <div className={cn("p-3 rounded-2xl bg-white/5 border border-white/10", stat.color)}>
                  {stat.icon && <stat.icon className="w-6 h-6" />}
                </div>
                {stat.growth && (
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    {stat.growth}
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">{stat.label}</p>
              <h3 className="text-4xl font-black text-white mb-2">{stat.value}</h3>
              {stat.sub ? (
                <p className="text-[10px] text-primary/60 font-medium italic">{stat.sub}</p>
              ) : (
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mt-4">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "87%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
                  />
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Activity Hub */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-primary w-6 h-6" />
              <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Live Activity Hub</h2>
            </div>
            <button className="text-[10px] font-bold text-primary hover:text-white transition-colors uppercase tracking-[0.2em] px-4 py-2 border border-primary/20 rounded-full hover:bg-primary/10">Full History</button>
          </div>
          
          <GlassCard className="p-10">
            <div className="space-y-10 relative">
              <div className="absolute left-[7px] top-6 bottom-6 w-px bg-gradient-to-b from-primary via-primary-dark to-transparent opacity-30" />
              
              {[
                { title: "System Design Lecture", time: "10:00 AM", status: "In Progress", color: "bg-primary", sub: "Auditorium • Floor 3" },
                { title: "Lab Assignment Submitted", time: "Yesterday", status: "Verified", color: "bg-white", sub: "Distributed Systems (CS402)" },
                { title: "Library Return Due", time: "2 Days Ago", status: "Pending", color: "bg-primary-dark", sub: "The Pragmatic Programmer" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="relative pl-10 flex items-center group cursor-pointer"
                >
                  <div className={cn("absolute left-0 w-3.5 h-3.5 rounded-full border-2 border-background-dark z-10", item.color, i === 0 && "shadow-glow-olive-strong animate-pulse")} />
                  <div className="flex-1 flex justify-between items-center p-5 rounded-2xl hover:bg-white/[0.03] border border-transparent hover:border-white/10 transition-all">
                    <div>
                      <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{item.title}</h4>
                      <p className="text-slate-500 text-xs font-medium">{item.sub}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black text-slate-400 block mb-1 uppercase">{item.time}</span>
                      <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md", item.color === "bg-primary" ? "text-primary bg-primary/10" : "text-slate-400 bg-white/5")}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Quick Actions & Navigation */}
        <div className="space-y-10">
          <div className="flex items-center gap-3">
            <Cpu className="text-primary w-6 h-6" />
            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Quick Pulse</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "Neural AI", icon: Cpu, color: "text-primary" },
              { label: "Book Space", icon: Home, color: "text-white" },
              { label: "Map Nav", icon: MapPin, color: "text-primary-light" },
              { label: "Portal Key", icon: QrCode, color: "text-primary" }
            ].map((action, i) => (
              <GlassCard key={i} className="flex flex-col items-center justify-center p-8 text-center hover:scale-[1.02] transition-transform group">
                <div className={cn("p-4 rounded-xl bg-white/5 border border-white/10 mb-4", action.color)}>
                  {action.icon && <action.icon className="w-8 h-8" />}
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-white">{action.label}</span>
              </GlassCard>
            ))}
          </div>

          {/* Map Preview */}
          <GlassCard className="p-0 overflow-hidden h-64 group relative cursor-pointer border-primary/20 shadow-glow-olive">
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10" />
            <motion.div 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 1.5 }}
                className="w-full h-full bg-surface relative"
            >
                {/* Abstract Map Visualization */}
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <div className="w-48 h-48 border-2 border-primary rounded-full animate-ping" />
                  <div className="absolute w-32 h-32 border border-primary/40 rounded-full" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <MapPin className="text-primary w-12 h-12 drop-shadow-glow-olive" />
                </div>
            </motion.div>
            <div className="absolute bottom-6 left-8 z-20">
              <p className="text-lg font-black text-white uppercase italic tracking-tighter">Live Campus Map</p>
              <p className="text-[10px] text-primary font-bold tracking-[0.2em]">TOUCH TO NAVIGATE</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
