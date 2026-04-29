/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, MapPin, Package, Shield, Zap } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100 }
    },
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center px-10 pt-32 pb-12 overflow-hidden bg-[#1A1A1B] text-white">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FFD700] clip-path-hero opacity-5 pointer-events-none" />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto w-full flex items-center"
      >
        <div className="w-full lg:w-2/3">
          {/* Anti-Gravity Speed Tag */}
          <motion.div variants={itemVariants} className="inline-block px-3 py-1 bg-[#FFD700] text-[#1A1A1B] text-[10px] font-black uppercase tracking-widest mb-6">
            Anti-Gravity Logistics v1.0
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-[80px] md:text-[140px] leading-[0.85] font-black tracking-tighter mb-8 uppercase"
          >
            RIDE<br/><span className="text-[#FFD700]">SMARTER.</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-xl font-light text-gray-400 max-w-md leading-relaxed mb-10"
          >
            The most efficient tricycle-hailing platform for emerging markets. 
            Built for speed, optimized for conversion.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-8 mb-16">
            <div className="flex flex-col">
              <span className="text-4xl font-bold">1.2s</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">Avg Match Time</span>
            </div>
            <div className="w-px h-10 bg-white/10 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-4xl font-bold">4.9/5</span>
              <span className="text-[10px] uppercase tracking-widest opacity-50">User Rating</span>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a 
              href="#booking" 
              className="px-8 py-5 bg-[#FFD700] text-[#1A1A1B] text-xl font-black uppercase tracking-tighter shadow-xl hover:translate-y-[-2px] transition-all"
            >
              Get A Ride
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Hero Visual Component Placeholder */}
      <motion.div 
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, type: "spring" }}
        className="absolute bottom-0 right-0 w-[40%] h-[60%] hidden lg:block transform rotate-[-5deg]"
      >
        <div className="relative w-full h-full">
           <div className="w-full h-full bg-gradient-to-br from-[#FFD700] to-yellow-600 rounded-l-[100px] border-[20px] border-[#1A1A1B] flex items-center justify-center overflow-hidden">
              <span className="text-9xl font-black text-[#1A1A1B] opacity-20">TRIGO</span>
           </div>
        </div>
      </motion.div>
    </section>
  );
}
