/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Hero from "./components/hero/Hero";
import BookingForm from "./components/booking/BookingForm";
import HowItWorks from "./components/info/HowItWorks";
import LiveFleetDensity from "./components/fleet/LiveFleet";
import { Shield, Zap, Globe, Package } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#1A1A1B] selection:bg-yellow-400 selection:text-black">
      {/* Global Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-10 py-8 border-b border-white/10 backdrop-blur-md bg-[#1A1A1B]/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#FFD700] rounded-sm"></div>
          <span className="text-2xl font-black uppercase tracking-tighter text-[#FFD700]">TriGo</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-white/50">
           <a href="#how-it-works" className="text-[#FFD700]">Platform</a>
           <a href="#booking" className="hover:text-white transition-colors">Logistics</a>
           <a href="#" className="hover:text-white transition-colors">Drivers</a>
           <button className="px-4 py-1 border border-white/20 rounded-full text-white hover:border-[#FFD700] hover:text-[#FFD700] transition-all">
             Sign In
           </button>
        </div>
      </nav>

      <main>
        <Hero />
        
        {/* Social Proof / Stats Bar */}
        <div className="bg-[#FFD700] py-4 overflow-hidden border-y-4 border-[#1A1A1B]">
           <div className="flex whitespace-nowrap animate-marquee">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 mx-12 text-[#1A1A1B] font-black text-xl uppercase italic">
                  <Zap size={20} fill="currentColor" />
                  Fastest in the city
                  <Shield size={20} />
                  Insured items
                  <Globe size={20} />
                  Eco-friendly fleet
                  <Package size={20} />
                  Real-time delivery
                </div>
              ))}
           </div>
        </div>

        <section id="system" className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto py-24 px-6 items-start">
           <div className="space-y-8">
              <div>
                <h2 className="text-[60px] md:text-[100px] font-black uppercase tracking-tighter text-white leading-[0.8] mb-8">
                    BUILT FOR <br />
                    <span className="text-[#FFD700]">FRICTIONLESS</span> <br />
                    COMMERCE.
                </h2>
                <p className="text-gray-400 text-lg font-medium leading-tight max-w-md">
                    TriGo isn't just a ride. It's a logistics layer for the modern city. 
                    From document runs to midnight hauls, we clear the path.
                </p>
              </div>
              
              <LiveFleetDensity />

              <div className="grid grid-cols-2 gap-6">
                 <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                    <span className="block text-3xl font-black text-white">100k+</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Deliveries Done</span>
                 </div>
                 <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                    <span className="block text-3xl font-black text-white">4.9/5</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Avg. Rating</span>
                 </div>
              </div>
           </div>

           <div className="sticky top-24">
              <BookingForm />
           </div>
        </section>

        <HowItWorks />
        
        {/* Mobile Call to Action */}
        <section className="bg-yellow-500 py-32 px-6 text-center">
            <h3 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-[#1A1A1B] mb-12">
               YOUR CITY, <br /> UNLOCKED.
            </h3>
            <button className="mx-auto flex items-center gap-4 px-12 py-8 bg-[#1A1A1B] text-[#FFD700] text-3xl font-black uppercase italic rounded-full shadow-2xl hover:scale-105 transition-transform">
               Start Ridin' Now
            </button>
        </section>
      </main>

      <footer className="px-10 py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center bg-[#1A1A1B] text-white">
        <div className="flex gap-4 mb-4 md:mb-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
            <span className="text-[10px] font-mono opacity-50 uppercase">SYSTEMS ONLINE: EDGE CACHE ACTIVE</span>
          </div>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest opacity-40 flex flex-wrap justify-center gap-4">
           <span>React 19</span>
           <span>•</span>
           <span>Firebase DB</span>
           <span>•</span>
           <span>100 Lighthouse Score</span>
           <span>•</span>
           <span>© 2026 TriGo</span>
        </div>
      </footer>
    </div>
  );
}
