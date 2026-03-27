"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Electronic", value: 400, color: "#696cff" },
  { name: "Fashion", value: 300, color: "#71dd37" },
  { name: "Decor", value: 300, color: "#03c3ec" },
  { name: "Sports", value: 200, color: "#8592a3" },
];

export function OrderStatistics() {
  return (
    <div className="card h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h5 className="card-title">Order Statistics</h5>
          <p className="text-xs text-muted">42.82k Total Sales</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div style={{ width: 140, height: 140 }}>
           <ResponsiveContainer width="100%" height="100%">
             <PieChart>
               <Pie
                 data={data}
                 cx="50%"
                 cy="50%"
                 innerRadius={45}
                 outerRadius={60}
                 paddingAngle={5}
                 dataKey="value"
               >
                 {data.map((entry, index) => (
                   <Cell key={`cell-${index}`} fill={entry.color} />
                 ))}
               </Pie>
               <Tooltip />
             </PieChart>
           </ResponsiveContainer>
        </div>
        <div className="flex flex-col justify-center">
           <h3 className="text-2xl font-bold">8,258</h3>
           <p className="text-xs">Total Orders</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4">
         {data.map((item) => (
           <div key={item.name} className="flex justify-between items-center">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded flex items-center justify-center" style={{ backgroundColor: `${item.color}20`, color: item.color }}>
                 <span className="text-xs font-bold">{item.name[0]}</span>
               </div>
               <div>
                 <p className="text-sm font-semibold text-heading">{item.name}</p>
                 <p className="text-xs text-muted">Mobile, Earbuds, TV</p>
               </div>
             </div>
             <span className="text-sm font-bold">82.5k</span>
           </div>
         ))}
      </div>

      <style jsx>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mt-6 { margin-top: 1.5rem; }
        .w-8 { width: 2rem; }
        .h-8 { height: 2rem; }
        .rounded { border-radius: 0.375rem; }
        .h-full { height: 100%; }
        .card-title { font-size: 1.125rem; font-weight: 600; color: var(--heading); }
        .text-heading { color: var(--heading); }
      `}</style>
    </div>
  );
}
