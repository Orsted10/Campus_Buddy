import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Decorative3D } from "../components/Decorative3D";
import { GlassCard } from "../components/GlassCard";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background-dark overflow-x-hidden relative">
      <Decorative3D />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-10 py-8 flex justify-between items-center backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg shadow-glow-olive-strong rotate-45" />
          <span className="text-2xl font-black text-white italic tracking-tighter">CAMPUS<span className="text-primary not-italic">BUDDY</span></span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Pricing</a>
          <a href="#" className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">University</a>
          <Link to="/login" className="px-8 py-3 bg-primary text-background-dark font-black rounded-full shadow-glow-olive hover:scale-105 transition-all text-sm uppercase tracking-tighter block">Enter Academy</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-40 px-10 relative z-10 flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1 }}
           className="mb-6 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 inline-flex items-center gap-2"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Next-Gen Campus OS v2.0 is Live</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[10rem] font-black leading-[0.8] tracking-tighter shimmer-text italic uppercase mb-12"
        >
          ELITE<br />EXPERIENCE
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl text-slate-400 max-w-2xl mb-12 font-medium"
        >
          The ultimate digital layer for your academic life. Fluid animations, 3D intelligence, and a <span className="text-white border-b-2 border-primary">sexy olive dark</span> interface.
        </motion.p>

        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8 }}
           className="flex gap-6"
        >
          <Link to="/signup" className="group px-12 py-5 bg-white text-black font-black rounded-full hover:bg-primary transition-all flex items-center gap-3 text-lg uppercase tracking-tighter">
            Get Membership <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-12 py-5 border border-white/10 text-white font-black rounded-full hover:bg-white/5 transition-all text-lg uppercase tracking-tighter backdrop-blur-md">
            Watch Reality
          </button>
        </motion.div>

        {/* Feature Cards Showcase */}
        <section className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-7xl pb-40">
           {[
             { title: "Neural Sync", desc: "Automated schedule optimization with AI-driven priority queues.", icon: Zap },
             { title: "Glass Architecture", desc: "A stunning refractive interface designed for visual peak focus.", icon: ShieldCheck },
             { title: "Global Academy", desc: "Connect with elite institutions across the digital hemisphere.", icon: Globe }
           ].map((feature, i) => (
             <GlassCard key={i} className="text-left group hover:scale-[1.05] transition-transform duration-500">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 border border-primary/20 group-hover:bg-primary group-hover:text-black transition-colors">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-4">{feature.title}</h3>
                <p className="text-slate-400 font-medium leading-relaxed">{feature.desc}</p>
             </GlassCard>
           ))}
        </section>
      </main>
    </div>
  );
};
