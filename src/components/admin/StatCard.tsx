"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  delay?: number;
}

export default function StatCard({ title, value, trend, trendUp, icon: Icon, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="relative group bg-onyx-light border border-gold/10 rounded-3xl p-6 overflow-hidden shadow-lg shadow-black/20"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <p className="font-cairo text-pearl/60 text-sm mb-2">{title}</p>
          <h3 className="font-amiri text-3xl font-bold text-pearl mb-2">{value}</h3>
          
          {trend && (
            <div className={`flex items-center gap-1 text-xs font-cairo font-bold ${trendUp ? "text-emerald-400" : "text-crimson"}`}>
              <span>{trendUp ? "↑" : "↓"}</span>
              <span>{trend}</span>
            </div>
          )}
        </div>
        
        <div className="w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center shadow-inner shadow-gold/5">
          <Icon className="w-6 h-6 text-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]" />
        </div>
      </div>
    </motion.div>
  );
}
