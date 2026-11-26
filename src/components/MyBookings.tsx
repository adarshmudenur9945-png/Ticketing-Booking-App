import React, { useState } from 'react';
import { 
  Ticket, Download, Trash2, 
  X, Plane, Train, Bus, AlertCircle
} from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onViewTicket: (booking: Booking) => void;
  onCancelBooking: (bookingId: string) => void;
  onDeleteBooking?: (bookingId: string) => void;
}

export const MyBookings: React.FC<MyBookingsProps> = ({
  isOpen,
  onClose,
  bookings,
  onViewTicket,
  onCancelBooking,
  onDeleteBooking,
}) => {
  const [selectedCancelBooking, setSelectedCancelBooking] = useState<Booking | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg overflow-y-auto">
      <div className="relative w-full max-w-4xl glass-card bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-cyan-400" />
              My Trips & Saved Bookings ({bookings.length})
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              View active e-tickets, download boarding passes, or manage cancellations
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <div className="text-center py-16">
            <Ticket className="w-16 h-16 text-slate-700 mx-auto mb-3" />
            <h4 className="text-base font-bold text-white">No Active Bookings Yet</h4>
            <p className="text-xs text-slate-400 mt-1">
              Search flights, trains, or buses above to make your first booking!
            </p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {bookings.map((b) => {
              const IconComp = b.transportType === 'flight' ? Plane : b.transportType === 'train' ? Train : Bus;

              return (
                <div
                  key={b.id}
                  className="bg-slate-950/90 rounded-2xl p-5 border border-white/10 flex flex-wrap items-center justify-between gap-4 shadow-lg hover:border-cyan-500/40 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-400">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-white text-base">
                          {b.fromCity} → {b.toCity}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                            b.status === 'CANCELLED'
                              ? 'text-red-400 bg-red-950 border-red-500/30'
                              : 'text-emerald-400 bg-emerald-950 border-emerald-500/30'
                          }`}
                        >
                          {b.status}
                        </span>
                      </div>

                      <p className="text-xs text-slate-400 mt-0.5">
                        PNR: <span className="font-mono text-cyan-400 font-bold">{b.pnr}</span> • Date: {b.travelDate} • {b.passengers.length} Traveller(s)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-white">₹{b.totalAmount}</span>

                    <button
                      onClick={() => onViewTicket(b)}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 text-xs font-black rounded-xl shadow-md shadow-cyan-500/20 hover:scale-105 transition-all flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>E-Ticket</span>
                    </button>

                    {b.status !== 'CANCELLED' ? (
                      <button
                        onClick={() => setSelectedCancelBooking(b)}
                        className="p-2 bg-slate-900 hover:bg-red-950 text-slate-400 hover:text-red-400 border border-white/10 rounded-xl transition-colors"
                        title="Cancel Ticket"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : onDeleteBooking ? (
                      <button
                        onClick={() => onDeleteBooking(b.id)}
                        className="p-2 bg-slate-900 hover:bg-red-950 text-slate-500 hover:text-red-400 border border-white/10 rounded-xl transition-colors"
                        title="Remove Cancelled Booking"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Cancellation Dialog */}
        {selectedCancelBooking && (
          <div className="mt-6 p-5 bg-red-950/40 border border-red-500/40 rounded-2xl space-y-3">
            <h4 className="text-sm font-bold text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400" />
              Confirm Ticket Cancellation
            </h4>
            <p className="text-xs text-slate-300">
              Are you sure you want to cancel booking <span className="font-mono text-white font-bold">{selectedCancelBooking.pnr}</span> ({selectedCancelBooking.fromCity} to {selectedCancelBooking.toCity})? 
              Estimated instant refund: <span className="font-bold text-emerald-400">₹{Math.round(selectedCancelBooking.totalAmount * 0.85)}</span> (85% refund after policy deduction).
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedCancelBooking(null)}
                className="px-4 py-1.5 bg-slate-900 text-xs text-slate-300 rounded-xl"
              >
                Keep Ticket
              </button>

              <button
                onClick={() => {
                  onCancelBooking(selectedCancelBooking.id);
                  setSelectedCancelBooking(null);
                }}
                className="px-4 py-1.5 bg-red-600 text-xs font-bold text-white rounded-xl shadow-md"
              >
                Confirm Cancel & Refund
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
