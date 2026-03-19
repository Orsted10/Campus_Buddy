import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Building2, Key, Wrench } from 'lucide-react';

export const Hostel = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Building2 className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Hostel Command</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <GlassCard className="p-8">
          <div className="mb-8 p-4 rounded-2xl bg-primary/10 border border-primary/20 inline-block">
            <Key className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-slate-400 text-sm font-bold uppercase tracking-[0.2em] mb-2">Room Assignment</h2>
          <p className="text-5xl font-black text-white mb-2 italic">North 402-B</p>
          <p className="text-primary text-sm font-bold tracking-widest uppercase">Premium Elite Suite</p>
        </GlassCard>

        <GlassCard className="p-8 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <Wrench className="w-8 h-8 text-white" />
            <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">Maintenance</h2>
          </div>
          <p className="text-slate-400 mb-6 text-sm">Submit a priority request for infrastructure repairs.</p>
          <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white font-bold uppercase tracking-widest rounded-xl transition-all hover:border-primary">
            File Request
          </button>
        </GlassCard>
      </div>
    </div>
  );
};
