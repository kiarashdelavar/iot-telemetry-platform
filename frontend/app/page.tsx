"use client";

import { motion } from "framer-motion";
import { Activity, Zap, Thermometer, Sun, Moon, LogOut, Database, Cpu, ShieldAlert } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import RobotCore from "./components/RobotCore";
import HistoryChart from "./components/HistoryChart";

export default function Dashboard() {
  const [telemetry, setTelemetry] = useState({ velocity: 0, motor_temperature: 0 });
  const [history, setHistory] = useState([]);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/telemetry");
        const data = await res.json();
        setTelemetry(data);
        const hRes = await fetch("http://127.0.0.1:8000/history");
        const hData = await hRes.json();
        setHistory(hData);
      } catch (e) { console.error("Link offline"); }
    };
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;
  const isCritical = telemetry.motor_temperature > 75;

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* NAV BAR */}
        <nav className="glass-card mb-10 p-5 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="p-3 bg-cyan-500 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <Activity className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter dark:text-white uppercase">Unit-01 <span className="text-cyan-500">Pro</span></h1>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-4 glass-card border-none hover:scale-110 transition-transform cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="text-yellow-400 w-6 h-6" /> : <Moon className="text-slate-700 w-6 h-6" />}
            </button>
            <button className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-sm tracking-widest hover:bg-red-700 shadow-xl shadow-red-600/20 transition-all">
              EXIT TERMINAL
            </button>
          </div>
        </nav>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* 3D CORE */}
          <div className="lg:col-span-8 h-[600px] glass-card relative overflow-hidden group border-2 border-cyan-500/20">
            <div className="absolute top-10 left-10 z-20 flex flex-col gap-4">
              <div className="bg-black/40 border border-white/20 px-6 py-2 rounded-full backdrop-blur-md">
                <span className="text-xs font-mono text-cyan-400 font-bold tracking-[0.5em] uppercase italic">Neural Digital Twin</span>
              </div>
              {isCritical && (
                <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.5 }} className="bg-red-600 text-white px-6 py-2 rounded-full font-black text-xs tracking-widest flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" /> THERMAL OVERLOAD
                </motion.div>
              )}
            </div>
            <RobotCore velocity={telemetry.velocity} temperature={telemetry.motor_temperature} />
          </div>

          {/* SIDEBAR ANALYTICS */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div className="glass-card p-10 flex-1 flex flex-col justify-center gap-12">
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <span className="stat-label">Velocity</span>
                  <Zap className="text-yellow-400 w-8 h-8" />
                </div>
                <span className="text-7xl font-black dark:text-white italic tracking-tighter">
                  {telemetry.velocity.toFixed(2)}<span className="text-lg ml-2 text-slate-500 not-italic font-mono">m/s</span>
                </span>
              </div>

              <div className="flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-12">
                <div className="flex flex-col gap-1">
                  <span className="stat-label">Core Temp</span>
                  <Thermometer className={`${isCritical ? 'text-red-500' : 'text-orange-500'} w-8 h-8`} />
                </div>
                <span className={`text-7xl font-black italic tracking-tighter ${isCritical ? 'text-red-500 animate-pulse' : 'dark:text-white'}`}>
                  {telemetry.motor_temperature.toFixed(1)}<span className="text-lg ml-2 text-slate-500 not-italic font-mono">°C</span>
                </span>
              </div>
            </div>

            <div className="glass-card p-8 h-[300px]">
               <HistoryChart data={history} />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}