/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Activity, Users } from "lucide-react";

export default function LiveFleetDensity() {
  return (
    <div className="bg-[#FFD700] p-6 rounded-[2rem] text-[#1A1A1B] overflow-hidden relative">
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-1 bg-black/10 rounded-full text-[10px] font-black uppercase tracking-widest">
                <Activity size={12} className="animate-pulse" />
                Live Network
            </div>
            <Users size={20} className="opacity-40" />
        </div>
        
        <div>
            <span className="block text-5xl font-black tracking-tighter leading-none mb-1">98% DENSITY</span>
            <span className="text-[10px] font-black uppercase tracking-widest opacity-40">Grid Ops: High Availability</span>
        </div>

        {/* Mini Map Visualization Simulation */}
        <div className="h-24 bg-black/5 rounded-2xl overflow-hidden relative border border-black/5">
             {/* Random blinking dots */}
             {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.2, 1] }}
                  transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                  className="absolute w-2 h-2 bg-[#1A1A1B] rounded-full"
                  style={{
                    top: `${Math.random() * 80 + 10}%`,
                    left: `${Math.random() * 80 + 10}%`
                  }}
                />
             ))}
             {/* Pulse ring in center */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 border border-black/20 rounded-full animate-ping" />
        </div>

        <p className="text-[10px] font-black uppercase tracking-tighter leading-none opacity-40">
            Real-time telemetry updated 2s ago. Optimized for extreme urban friction.
        </p>
      </div>
    </div>
  );
}
