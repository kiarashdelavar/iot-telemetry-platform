"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function HistoryChart({ data }: { data: any[] }) {
  // We need to reverse the data so the newest items appear on the right side of the chart
  const chartData = [...data].reverse();

  return (
    <div className="w-full h-full min-h-[250px] flex flex-col">
      <h3 className="text-gray-400 mb-4 text-sm font-medium tracking-wider flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
        LIVE TELEMETRY HISTORY
      </h3>
      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="id" hide />
            <YAxis 
              yAxisId="left" 
              stroke="#9ca3af" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#030712', border: '1px solid #1f2937', borderRadius: '8px' }}
              itemStyle={{ color: '#e5e7eb' }}
            />
            {/* The Temperature Line (Orange) */}
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="motor_temperature" 
              stroke="#f97316" 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false} 
            />
            {/* The Velocity Line (Cyan) */}
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="velocity" 
              stroke="#06b6d4" 
              strokeWidth={2} 
              dot={false}
              isAnimationActive={false} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}