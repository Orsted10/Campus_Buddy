import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { MapPin, Navigation } from 'lucide-react';

export const CampusMap = () => {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin className="text-primary w-8 h-8" />
          <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Campus Grid</h1>
        </div>
        <button className="px-6 py-3 bg-primary/20 hover:bg-primary/40 text-primary border border-primary/30 rounded-xl flex items-center gap-2 font-bold uppercase tracking-widest transition-all">
          <Navigation className="w-4 h-4" /> Locate Me
        </button>
      </div>
      
      <GlassCard className="flex-1 p-0 overflow-hidden relative min-h-[500px] border-primary/30 shadow-glow-olive-strong">
        <div className="absolute inset-0 bg-background-dark/50 z-10 pointer-events-none" />
        <div className="w-full h-full bg-surface relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-[600px] h-[600px] border border-primary/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
            <div className="absolute w-[400px] h-[400px] border-[2px] border-primary/40 rounded-full" />
            <div className="absolute w-[200px] h-[200px] border-[4px] border-primary/60 rounded-full" />
          </div>
          
          <div className="z-20 text-center">
            <MapPin className="w-16 h-16 text-primary mx-auto drop-shadow-[0_0_30px_rgba(107,142,35,0.8)]" />
            <p className="text-white font-black text-2xl mt-4 uppercase tracking-tighter">Main Node 01</p>
            <p className="text-primary font-bold tracking-[0.2em] text-sm">COORDINATES LOCKED</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
