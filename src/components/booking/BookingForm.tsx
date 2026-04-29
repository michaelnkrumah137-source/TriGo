/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, MapPin, Navigation, Package, Star, User } from "lucide-react";
import { cn } from "@/src/lib/utils";

type BookingType = "ride" | "delivery";

export default function BookingForm() {
  const [type, setType] = useState<BookingType>("ride");
  const [step, setStep] = useState(1);

  return (
    <section id="booking" className="py-24 px-6 bg-[#1A1A1B]">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-5xl font-black uppercase italic tracking-tighter text-white">
            READY TO <span className="text-[#FFD700]">TRIGO?</span>
          </h2>
        </div>

        {/* Mockup UI Container */}
        <div className="bg-[#252526] rounded-[40px] border-[8px] border-[#333] shadow-2xl overflow-hidden relative">
          {/* Header Map Simulation */}
          <div className="w-full h-48 bg-[#333] relative overflow-hidden bg-dot-grid">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-24 bg-[#FFD700]/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-12 h-12 bg-[#FFD700] rounded-full shadow-[0_0_20px_rgba(255,215,0,0.5)]"></div>
              </div>
            </div>
            <div className="absolute top-4 left-4 right-4 flex justify-between">
              <div className="px-3 py-1 bg-[#1A1A1B]/80 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                <span className="text-[#FFD700] text-lg leading-none mr-1">•</span> 42 RIDERS ACTIVE
              </div>
            </div>
          </div>
          
          <div className="p-8 flex flex-col gap-6">
            <div className="flex bg-[#1A1A1B] rounded-2xl p-1">
              <button 
                onClick={() => setType("ride")}
                className={cn(
                  "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                  type === "ride" ? "bg-[#FFD700] text-[#1A1A1B]" : "text-white/30 hover:text-white"
                )}
              >
                Ride
              </button>
              <button 
                onClick={() => setType("delivery")}
                className={cn(
                  "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                  type === "delivery" ? "bg-[#FFD700] text-[#1A1A1B]" : "text-white/30 hover:text-white"
                )}
              >
                Express
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-black text-gray-500 block mb-2 tracking-widest">Pickup Location</label>
                <div className="w-full bg-[#1A1A1B] p-4 rounded-2xl border border-white/5 flex justify-between items-center text-white font-bold">
                  <span className="text-sm">Current Location</span>
                  <div className="w-3 h-3 rounded-full bg-[#FFD700] shadow-[0_0_10px_#FFD700]"></div>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-black text-gray-500 block mb-2 tracking-widest">Destination</label>
                <input 
                  type="text" 
                  placeholder="WHERE TO?"
                  className="w-full bg-[#1A1A1B] p-4 rounded-2xl border border-white/5 text-white placeholder:text-white/10 font-black text-sm uppercase tracking-tighter transition-all outline-none focus:border-[#FFD700]"
                />
              </div>
            </div>

            <button className="w-full bg-[#FFD700] hover:bg-yellow-400 active:scale-95 text-[#1A1A1B] py-5 rounded-2xl font-black uppercase tracking-tighter text-xl shadow-lg transition-all flex items-center justify-center gap-2">
              Book Instant
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
