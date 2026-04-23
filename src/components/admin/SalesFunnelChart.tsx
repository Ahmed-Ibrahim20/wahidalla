"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "السبت", visits: 1200, sales: 800 },
  { name: "الأحد", visits: 1800, sales: 1200 },
  { name: "الإثنين", visits: 1400, sales: 900 },
  { name: "الثلاثاء", visits: 2200, sales: 1500 },
  { name: "الأربعاء", visits: 2800, sales: 2000 },
  { name: "الخميس", visits: 3200, sales: 2500 },
  { name: "الجمعة", visits: 4000, sales: 3000 },
];

export default function SalesFunnelChart() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="w-full h-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          style={{ direction: "ltr" }} // Important for Recharts in RTL mode
        >
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#808080" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#808080" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(212, 175, 55, 0.1)" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="rgba(212, 175, 55, 0.5)" 
            tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12, fontFamily: 'Cairo' }}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis 
            stroke="rgba(212, 175, 55, 0.5)" 
            tick={{ fill: 'rgba(255, 255, 255, 0.5)', fontSize: 12, fontFamily: 'Cairo' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1E1E1E', 
              borderColor: 'rgba(212, 175, 55, 0.2)',
              borderRadius: '16px',
              fontFamily: 'Cairo',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              color: '#fff'
            }}
            itemStyle={{ color: '#D4AF37' }}
          />
          <Area 
            type="monotone" 
            dataKey="visits" 
            name="الزيارات"
            stroke="#808080" 
            fillOpacity={1} 
            fill="url(#colorVisits)" 
          />
          <Area 
            type="monotone" 
            dataKey="sales" 
            name="المبيعات"
            stroke="#D4AF37" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorSales)" 
            activeDot={{ r: 8, fill: "#D4AF37", stroke: "#1E1E1E", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
