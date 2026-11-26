import React, { useState } from 'react';
import { Plane, Train, Bus, Ticket, Database, UserCheck, Menu, X, Smartphone } from 'lucide-react';
import { TransportType } from '../types';
import { type DbConnectionStatus } from '../firebase';

interface NavbarProps {
  activeTab: TransportType;
  setActiveTab: (tab: TransportType) => void;
  onOpenMyBookings: () => void;
  onOpenPNRTracker: () => void;
  bookingCount: number;
  dbStatus: DbConnectionStatus;
  dbError?: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenMyBookings,
  onOpenPNRTracker,
  bookingCount,
  dbStatus,
  dbError,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('flight')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
              <Plane className="w-6 h-6 text-white transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  TripPulse
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold bg-cyan-500/20 text-cyan-400 rounded-md border border-cyan-500/30 uppercase tracking-widest">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-400 hidden sm:block">
                MakeMyTrip Inspired Booking Suite
              </p>
            </div>
          </div>

          {/* Center Transport Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10 shadow-inner">
            <button
              onClick={() => setActiveTab('flight')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'flight'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-100'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Plane className={`w-4 h-4 ${activeTab === 'flight' ? 'animate-bounce' : ''}`} />
              <span>Flights</span>
            </button>

            <button
              onClick={() => setActiveTab('train')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'train'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/30 scale-100'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Train className={`w-4 h-4 ${activeTab === 'train' ? 'animate-bounce' : ''}`} />
              <span>Trains</span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded font-bold border border-amber-400/30">
                IRCTC
              </span>
            </button>

            <button
              onClick={() => setActiveTab('bus')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeTab === 'bus'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/30 scale-100'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Bus className={`w-4 h-4 ${activeTab === 'bus' ? 'animate-bounce' : ''}`} />
              <span>Buses</span>
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            
            {/* Firebase Live Database Badge */}
            <div
              title={dbError || 'Cloud Firestore connected'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                dbStatus === 'connected'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : dbStatus === 'connecting'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-300'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  dbStatus === 'connected'
                    ? 'bg-emerald-400 animate-pulse'
                    : dbStatus === 'connecting'
                    ? 'bg-amber-400 animate-pulse'
                    : 'bg-red-400'
                }`}
              />
              <Database className="w-3.5 h-3.5" />
              <span>
                {dbStatus === 'connected'
                  ? 'Firebase DB Connected'
                  : dbStatus === 'connecting'
                  ? 'Connecting DB...'
                  : 'DB Offline'}
              </span>
            </div>

            <button
              onClick={onOpenPNRTracker}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-white/10 transition-all"
            >
              <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Live PNR Status</span>
            </button>

            <button
              onClick={onOpenMyBookings}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-slate-800 to-slate-900 border border-white/15 hover:border-cyan-500/50 shadow-md hover:shadow-cyan-500/10 transition-all"
            >
              <Ticket className="w-4 h-4 text-cyan-400" />
              <span>My Trips</span>
              {bookingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-cyan-500 text-slate-950 font-extrabold text-xs rounded-full flex items-center justify-center animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>

            {/* Profile Avatar simulated button */}
            <div className="flex items-center gap-2 pl-2 border-l border-white/10">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 p-0.5 flex items-center justify-center shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <UserCheck className="w-4 h-4 text-purple-400" />
                </div>
              </div>
              <div className="text-left hidden xl:block">
                <p className="text-xs font-bold text-slate-200">Hi, Traveler</p>
                <p className="text-[10px] text-cyan-400 font-medium">MMT Black Member</p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenMyBookings}
              className="relative p-2 bg-slate-800 rounded-xl text-cyan-400 border border-white/10"
            >
              <Ticket className="w-5 h-5" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {bookingCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white border border-white/10"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-card border-t border-white/10 px-4 py-4 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => { setActiveTab('flight'); setIsMobileMenuOpen(false); }}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold ${
                activeTab === 'flight' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              <Plane className="w-5 h-5" />
              <span>Flights</span>
            </button>

            <button
              onClick={() => { setActiveTab('train'); setIsMobileMenuOpen(false); }}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold ${
                activeTab === 'train' ? 'bg-orange-600 border-orange-400 text-white' : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              <Train className="w-5 h-5" />
              <span>Trains</span>
            </button>

            <button
              onClick={() => { setActiveTab('bus'); setIsMobileMenuOpen(false); }}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold ${
                activeTab === 'bus' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-900 border-white/10 text-slate-300'
              }`}
            >
              <Bus className="w-5 h-5" />
              <span>Buses</span>
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-bold text-amber-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Database className="w-4 h-4 text-amber-400" />
                Firebase Database
              </span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-black ${
                  dbStatus === 'connected'
                    ? 'text-emerald-400 bg-emerald-950'
                    : dbStatus === 'connecting'
                    ? 'text-amber-300 bg-amber-950'
                    : 'text-red-400 bg-red-950'
                }`}
              >
                {dbStatus === 'connected'
                  ? 'CONNECTED'
                  : dbStatus === 'connecting'
                  ? 'CONNECTING'
                  : 'OFFLINE'}
              </span>
            </div>

            <button
              onClick={() => { onOpenPNRTracker(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center justify-between p-3 bg-slate-900/80 rounded-xl text-xs font-semibold text-slate-200 border border-white/10"
            >
              <span className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-cyan-400" />
                Live PNR Status
              </span>
              <span className="text-[10px] text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded">IRCTC / Airline</span>
            </button>

            <button
              onClick={() => { onOpenMyBookings(); setIsMobileMenuOpen(false); }}
              className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl text-xs font-semibold text-white border border-blue-500/30"
            >
              <span className="flex items-center gap-2">
                <Ticket className="w-4 h-4 text-cyan-400" />
                My Trips & Boarding Passes
              </span>
              {bookingCount > 0 && (
                <span className="bg-cyan-500 text-slate-950 px-2 py-0.5 rounded-full text-[10px] font-black">
                  {bookingCount} Active
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
