import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Decorative3D } from './Decorative3D';
import { Search, Bell, ChevronDown } from 'lucide-react';

export const Layout = () => {
  return (
    <div className="flex h-screen bg-background-dark overflow-hidden relative">
      <Decorative3D />
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-hidden z-10 relative">
        {/* Navbar */}
        <header className="h-24 flex items-center justify-between px-10 border-b border-white/5 backdrop-blur-md bg-background-dark/20 shrink-0">
          <div className="w-96 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search for courses, events, map..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-slate-500 text-white outline-none"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:bg-white/5 p-2 rounded-xl transition-colors">
              <Bell className="w-6 h-6 text-slate-300" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full shadow-glow-olive-strong border-2 border-background-dark"></span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex items-center gap-3 cursor-pointer group hover:bg-white/5 p-2 rounded-xl transition-colors">
              <p className="text-sm font-semibold text-slate-300 group-hover:text-white">Spring Term 2026</p>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
