import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { Bell, CheckCircle, Circle } from 'lucide-react';

export const Reminders = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Bell className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Task Queue</h1>
      </div>
      
      <GlassCard className="p-10">
        <h2 className="text-2xl font-bold text-white uppercase tracking-tighter mb-8 border-b border-white/10 pb-4">High Priority Tasks</h2>
        
        <div className="space-y-4">
          {[
            { task: "Submit Distributed Systems Assignment", time: "Today, 11:59 PM", done: false },
            { title: "Return Library Books", time: "Tomorrow, 5:00 PM", done: false },
            { title: "Neural Networks Quiz", time: "Friday, 10:00 AM", done: false },
            { title: "Pay Hostel Fees", time: "Next Monday", done: true },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer group">
              {item.done ? (
                <CheckCircle className="w-8 h-8 text-primary shadow-glow-olive shrink-0" />
              ) : (
                <Circle className="w-8 h-8 text-slate-500 group-hover:text-primary transition-colors shrink-0" />
              )}
              <div>
                <h4 className={`text-xl font-bold ${item.done ? 'text-slate-500 line-through' : 'text-white'}`}>{item.task || item.title}</h4>
                <p className="text-sm text-primary font-bold tracking-widest uppercase mt-1">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
