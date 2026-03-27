"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { name: "Jan", revenue: 2000 },
  { name: "Feb", revenue: 1500 },
  { name: "Mar", revenue: 2800 },
  { name: "Apr", revenue: 2200 },
  { name: "May", revenue: 3500 },
  { name: "Jun", revenue: 2900 },
  { name: "Jul", revenue: 4100 },
];

export function RevenueChart() {
  return (
    <div className="card h-full">
      <div className="flex justify-between items-center mb-4">
        <h5 className="card-title">Total Revenue</h5>
        <div className="flex gap-2">
           <span className="text-xs text-muted flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> 2024</span>
           <span className="text-xs text-muted flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-info" /> 2023</span>
        </div>
      </div>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: "#a1acb8" }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: "#a1acb8" }} 
            />
            <Tooltip 
              cursor={{ fill: "rgba(105, 108, 255, 0.05)" }}
              contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
            />
            <Bar dataKey="revenue" radius={[4, 4, 0, 0]} barSize={30}>
               {data.map((entry, index) => (
                 <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#696cff" : "#03c3ec"} />
               ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <style jsx>{`
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .mb-4 { margin-bottom: 1rem; }
        .gap-1 { gap: 0.25rem; }
        .gap-2 { gap: 0.5rem; }
        .w-2 { width: 0.5rem; }
        .h-2 { height: 0.5rem; }
        .rounded-full { border-radius: 9999px; }
        .bg-primary { background-color: var(--primary); }
        .bg-info { background-color: var(--info); }
        .h-full { height: 100%; }
        .card-title { font-size: 1.125rem; font-weight: 600; color: var(--heading); }
      `}</style>
    </div>
  );
}
