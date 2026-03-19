import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { CalendarCheck } from 'lucide-react';

export const Attendance = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <CalendarCheck className="text-primary w-8 h-8" />
        <h1 className="text-4xl font-black text-white italic uppercase tracking-tighter shimmer-text">Attendance Tracking</h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { course: "CS402: Distributed Systems", percentage: 92, color: "from-primary to-primary-dark" },
          { course: "MA201: Applied Mathematics", percentage: 85, color: "from-primary-light to-primary" },
          { course: "EL101: Communication", percentage: 76, color: "from-red-500 to-red-700" }
        ].map((item, i) => (
          <GlassCard key={i} className="text-center p-8 hover:scale-105 transition-transform duration-300">
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wider h-14">{item.course}</h3>
            
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" 
                        strokeDasharray={377} 
                        strokeDashoffset={377 - (377 * item.percentage) / 100} 
                        className={`text-primary`} />
              </svg>
              <span className="absolute text-2xl font-black text-white">{item.percentage}%</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};
