import React from 'react';
import { Plane, ShieldCheck, Heart, Headphones } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="glass-nav border-t border-white/10 mt-20 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
                <Plane className="w-4 h-4 transform -rotate-45" />
              </div>
              <span className="text-lg font-black text-white">TripPulse</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              India's premier MakeMyTrip inspired flight, train, and bus booking app. Guaranteed zero convenience fee on special bookings.
            </p>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-3">Bookings</h4>
            <ul className="space-y-2">
              <li className="hover:text-cyan-400 cursor-pointer">Domestic Flights</li>
              <li className="hover:text-cyan-400 cursor-pointer">IRCTC Vande Bharat Express</li>
              <li className="hover:text-cyan-400 cursor-pointer">AC Sleeper Bus Booking</li>
              <li className="hover:text-cyan-400 cursor-pointer">PNR Status Live Tracker</li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-3">Support & Policies</h4>
            <ul className="space-y-2">
              <li className="hover:text-cyan-400 cursor-pointer">24x7 Customer Helpdesk</li>
              <li className="hover:text-cyan-400 cursor-pointer">Cancellation & Refund Policy</li>
              <li className="hover:text-cyan-400 cursor-pointer">Zero Convenience Fee Claim</li>
              <li className="hover:text-cyan-400 cursor-pointer">Privacy & Security</li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-3">24x7 Customer Care</h4>
            <div className="p-3 bg-slate-900 rounded-2xl border border-white/10 flex items-center gap-3">
              <Headphones className="w-6 h-6 text-cyan-400" />
              <div>
                <p className="font-bold text-white text-xs">1800 200 9945 (Toll Free)</p>
                <p className="text-[10px] text-slate-400">Instant AI Assistant Assistance</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 TripPulse App. All rights reserved. Inspired by MakeMyTrip.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for seamless travel</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
