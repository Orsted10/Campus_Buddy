import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, Loader2, User, Hash } from 'lucide-react';

export const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    registrationId: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const { error } = await signUp({ 
        email: formData.email, 
        password: formData.password,
        options: {
          data: {
            full_name: formData.fullName,
            registration_id: formData.registrationId
          }
        }
      });
      if (error) throw error;
      navigate('/dashboard'); // redirects if successful or auto-confirm is on
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-white italic tracking-tighter mb-2 shimmer-text uppercase">
            Campus<span className="text-primary not-italic">Buddy</span>
          </h1>
          <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-sm">New Recruit Registration</p>
        </div>

        <div className="glass-card p-8 shadow-glow-olive-strong border-primary/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-500 text-sm font-semibold text-center">
                {error}
              </div>
            )}
            
            <div className="space-y-4">
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>

              <div className="relative group">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  name="registrationId"
                  required
                  value={formData.registrationId}
                  onChange={handleChange}
                  placeholder="Registration ID / Roll No" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>

              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Institution Email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>
              
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input 
                  type="password"
                  name="password" 
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Security Key (Min 6 chars)" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-primary focus:bg-white/10 transition-all outline-none"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-light hover:to-primary text-background-dark font-black tracking-[0.2em] uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(107,142,35,0.4)] hover:shadow-glow-olive-strong disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center italic"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin text-white" /> : "Establish Uplink"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-400 text-sm font-medium">
              Existing operative? <Link to="/login" className="text-primary hover:text-white transition-colors font-bold ml-1">Initiate Sync</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
