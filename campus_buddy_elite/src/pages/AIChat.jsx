import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { MessageSquare, Send } from 'lucide-react';

export const AIChat = () => {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center gap-3">
        <MessageSquare className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Neural AI Sync</h1>
      </div>
      
      <GlassCard className="flex-1 flex flex-col p-6 min-h-[500px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
               <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%] shadow-glow-olive">
              <p className="text-slate-300 text-sm leading-relaxed">System optimal. How can I assist with your academic workflows today?</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 relative">
          <input 
            type="text" 
            placeholder="Initialize command sequence..." 
            className="w-full bg-background-dark/50 border border-white/10 rounded-xl py-4 pl-4 pr-14 text-white placeholder:text-slate-500 focus:border-primary transition-all outline-none"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary/20 hover:bg-primary/40 text-primary rounded-lg flex items-center justify-center transition-colors">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>
    </div>
  );
};
