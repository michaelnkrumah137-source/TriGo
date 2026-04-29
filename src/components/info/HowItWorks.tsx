/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Bike, ShieldCheck, TrendingUp } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Bike className="text-yellow-500" size={40} />,
      title: "Set Destination",
      desc: "Tap your location and where you're headed. We calculate the most efficient urban route."
    },
    {
      icon: <ShieldCheck className="text-blue-500" size={40} />,
      title: "Get Matched",
      desc: "Verified TriGo drivers blink on your map. Choose your ride based on rating or speed."
    },
    {
      icon: <TrendingUp className="text-green-500" size={40} />,
      title: "Hustle On",
      desc: "Track your journey in real-time. Transparent pricing, no surprises, just speed."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#1A1A1B] text-white overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-4">
           <div className="w-full">
              <div className="inline-block px-3 py-1 bg-[#FFD700] text-[#1A1A1B] text-[10px] font-black uppercase tracking-widest mb-6">
                Operational Framework
              </div>
              <h2 className="text-7xl md:text-[100px] font-black uppercase tracking-tighter leading-[0.8] mb-8">
                THE <span className="text-[#FFD700]">PROCESS.</span>
              </h2>
           </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col gap-6"
            >
              <div className="text-[120px] font-black leading-none opacity-5 group-hover:opacity-10 transition-opacity">
                0{idx+1}
              </div>
              <div className="-mt-16">
                <h3 className="text-3xl font-black uppercase tracking-tighter text-[#FFD700] mb-4">{step.title}</h3>
                <p className="text-xl font-light text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
