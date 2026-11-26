import React, { useState } from 'react';
import { Smartphone, Search, AlertCircle, X } from 'lucide-react';
import { Booking } from '../types';
import { getBookingByPnrFromFirebase } from '../firebase';

interface PNRTrackerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
}

export const PNRTracker: React.FC<PNRTrackerProps> = ({ isOpen, onClose, bookings }) => {
  const [pnrInput, setPnrInput] = useState('');
  const [matchedBooking, setMatchedBooking] = useState<Booking | null>(null);
  const [notFoundPnr, setNotFoundPnr] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  if (!isOpen) return null;

  const lookupPnr = async (rawPnr: string) => {
    const normalized = rawPnr.trim().toUpperCase();
    if (!normalized) return;

    setIsSearching(true);
    setNotFoundPnr(null);
    setMatchedBooking(null);

    try {
      const firestoreMatch = await getBookingByPnrFromFirebase(normalized);
      if (firestoreMatch) {
        setMatchedBooking(firestoreMatch);
        return;
      }
    } catch (err) {
      console.warn('Firestore PNR lookup note:', err);
    } finally {
      setIsSearching(false);
    }

    // Fallback to in-memory synced bookings if Firestore lookup returned empty/offline
    const localMatch = bookings.find((b) => b.pnr.toUpperCase() === normalized);
    if (localMatch) {
      setMatchedBooking(localMatch);
    } else {
      setNotFoundPnr(normalized);
    }
  };

  const handleSearchPNR = (e: React.FormEvent) => {
    e.preventDefault();
    void lookupPnr(pnrInput);
  };

  const getItemTitle = (booking: Booking) => {
    if ('airlineName' in booking.item) {
      return `${booking.item.airlineName} (${booking.item.flightCode})`;
    }
    if ('trainName' in booking.item) {
      return `${booking.item.trainName} (${booking.item.trainNumber})`;
    }
    return `${booking.item.operatorName} (${booking.item.busType})`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg overflow-y-auto">
      <div className="relative w-full max-w-xl glass-card bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-cyan-400" />
              Live PNR & Booking Status
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Look up real-time booking status & seat allocation from Cloud Firestore
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input form */}
        <form onSubmit={handleSearchPNR} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              Enter PNR / Booking Reference Number
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={16}
                required
                placeholder="e.g. MMT-892041"
                value={pnrInput}
                onChange={(e) => setPnrInput(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white font-mono tracking-widest uppercase focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs rounded-2xl shadow-lg shadow-cyan-500/20 flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>CHECK</span>
              </button>
            </div>
          </div>
        </form>

        {/* Quick-pick recent PNRs */}
        {bookings.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Recent PNRs:</span>
            {bookings.slice(0, 4).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  setPnrInput(b.pnr);
                  void lookupPnr(b.pnr);
                }}
                className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-950 border border-white/10 text-cyan-400 hover:border-cyan-500/50 transition-colors"
              >
                {b.pnr}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        {isSearching && (
          <div className="text-center py-10">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-300">Querying Cloud Firestore database...</p>
          </div>
        )}

        {notFoundPnr && !isSearching && (
          <div className="mt-6 p-5 bg-slate-950 rounded-2xl border border-amber-500/30 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white">No booking found for {notFoundPnr}</h4>
              <p className="text-xs text-slate-400 mt-1">
                Book a flight, train, or bus ticket first or check the exact PNR code (for example, <span className="font-mono text-cyan-400">MMT-XXXXXX</span>).
              </p>
            </div>
          </div>
        )}

        {matchedBooking && !isSearching && (
          <div className="mt-6 p-5 bg-slate-950 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 gap-3">
              <div>
                <h4 className="font-extrabold text-white text-base">{getItemTitle(matchedBooking)}</h4>
                <p className="text-xs text-slate-400">
                  {matchedBooking.fromCity} → {matchedBooking.toCity} • {matchedBooking.travelDate}
                </p>
              </div>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-xl border uppercase ${
                  matchedBooking.status === 'CANCELLED'
                    ? 'text-red-400 bg-red-950 border-red-500/30'
                    : 'text-emerald-400 bg-emerald-950 border-emerald-500/30'
                }`}
              >
                {matchedBooking.status}
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Passenger & Seat Allocation:
              </span>
              {matchedBooking.passengers.map((p, idx) => (
                <div key={p.id || idx} className="p-3 bg-slate-900 rounded-xl flex items-center justify-between text-xs">
                  <span className="font-bold text-white">
                    {p.title} {p.firstName} {p.lastName}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">PNR: {matchedBooking.pnr}</span>
                    <span className="font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/30">
                      Seat: {matchedBooking.selectedSeats[idx] || p.seatNumber || `S-${idx + 1}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
