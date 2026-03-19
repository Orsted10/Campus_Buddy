import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Settings as SettingsIcon, Shield, User, BellRing } from 'lucide-react';

export const Settings = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <SettingsIcon className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">System Settings</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <GlassCard className="p-8 space-y-8">
          <div className="flex items-center gap-4 border-b border-white/10 pb-4">
            <User className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">Profile Config</h2>
          </div>
          <div className="space-y-6">
            <div>
              <label className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2 block">Student Name</label>
              <input type="text" defaultValue="Ankan Roy" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary outline-none transition-colors" />
            </div>
            <div>
              <label className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2 block">Registration ID</label>
              <input type="text" defaultValue="2024CS01" disabled className="w-full bg-black/20 border border-white/5 rounded-xl px-4 py-3 text-slate-500 font-mono" />
            </div>
          </div>
        </GlassCard>

        <div className="space-y-8">
          <GlassCard className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <BellRing className="w-6 h-6 text-white" />
              <h2 className="text-xl font-bold text-white uppercase tracking-tighter">Notifications</h2>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
              <span className="text-sm font-bold text-white">Push Alerts</span>
              <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer border-2 border-primary-light">
                <div className="absolute right-1 top-0.5 w-4 h-4 bg-black rounded-full" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <Shield className="w-6 h-6 text-white" />
              <h2 className="text-xl font-bold text-white uppercase tracking-tighter">Security</h2>
            </div>
            <button className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-bold uppercase tracking-widest rounded-xl transition-all border border-red-500/30">
              Reset Password
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
