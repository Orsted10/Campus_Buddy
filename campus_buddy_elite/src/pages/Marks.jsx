import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { GraduationCap } from 'lucide-react';

export const Marks = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <GraduationCap className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Academic Marks</h1>
      </div>
      
      <GlassCard className="p-10">
        <h2 className="text-2xl font-bold text-white uppercase tracking-tighter mb-8">Semester Performance</h2>
        
        <div className="space-y-6">
          {[
            { subject: "Data Structures", grade: "A", points: 9.5 },
            { subject: "Operating Systems", grade: "B+", points: 8.5 },
            { subject: "Machine Learning", grade: "A+", points: 10.0 },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-white">{item.subject}</h4>
                <div className="w-full bg-white/10 h-2 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: `${item.points * 10}%` }} 
                    className="h-full bg-primary"
                    transition={{ duration: 1, delay: i * 0.2 }}
                  />
                </div>
              </div>
              <div className="ml-8 text-center">
                <span className="block text-3xl font-black text-primary">{item.grade}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">{item.points} CGPA</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};
