"use client";

import { motion } from "framer-motion";
import { Activity, Lock, User, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/"), 1500); // Simulate JWT logic
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-12 flex flex-col items-center"
      >
        <div className="w-20 h-20 bg-cyan-500 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-cyan-500/40 mb-8">
          <Activity className="text-white w-10 h-10" />
        </div>
        
        <h2 className="text-4xl font-black dark:text-white mb-2 tracking-tighter">TERMINAL 01</h2>
        <p className="stat-label mb-10 text-center">Authorization Required to Access Stream</p>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Operator ID" 
              className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 pl-12 rounded-2xl outline-none focus:border-cyan-500 transition-colors dark:text-white" 
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
            <input 
              type="password" 
              placeholder="Access Key" 
              className="w-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5 pl-12 rounded-2xl outline-none focus:border-cyan-500 transition-colors dark:text-white" 
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-cyan-500 text-white p-5 rounded-2xl font-black tracking-widest flex items-center justify-center gap-2 hover:bg-cyan-600 transition-all shadow-xl shadow-cyan-500/20"
          >
            {loading ? "DECRYPTING..." : "ENTER TERMINAL"}
            {!loading && <ChevronRight className="w-5 h-5" />}
          </button>
        </form>
      </motion.div>
    </div>
  );
}