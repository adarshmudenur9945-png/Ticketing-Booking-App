import React, { useRef } from 'react';
import { 
  Download, Printer, Share2, CheckCircle2, Plane, Train, 
  Bus, X, QrCode, ShieldCheck, MapPin, Calendar, Clock, Ticket
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { Booking } from '../types';

interface TicketModalProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({
  booking,
  isOpen,
  onClose,
}) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !booking) return null;

  const handleDownloadTicket = async () => {
    if (ticketRef.current) {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        backgroundColor: '#090d16'
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `Ticket_${booking.pnr}_${booking.transportType.toUpperCase()}.png`;
      link.click();
    }
  };

  const IconComponent = booking.transportType === 'flight' ? Plane : booking.transportType === 'train' ? Train : Bus;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8">
        
        {/* Action Top Bar */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Booking Confirmed! Official Digital Ticket</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadTicket}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Ticket</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Ticket Container */}
        <div 
          ref={ticketRef} 
          className="glass-card bg-slate-900 border-2 border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-white relative overflow-hidden"
        >
          {/* Top Decorative Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  TripPulse Pass
                </span>
                <p className="text-xs text-slate-400 font-medium">
                  {booking.transportType.toUpperCase()} E-TICKET & BOARDING PASS
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">
                PNR / BOOKING REF
              </span>
              <span className="text-xl font-mono font-black text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-xl border border-cyan-500/30">
                {booking.pnr}
              </span>
            </div>
          </div>

          {/* Route Overview */}
          <div className="p-6 bg-slate-950/80 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">ORIGIN</span>
              <h3 className="text-2xl font-black text-white">{booking.fromCity}</h3>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[10px] text-cyan-400 font-bold uppercase mb-1">
                {booking.travelDate}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-400" />
                <div className="w-28 sm:w-40 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />
                <IconComponent className="w-5 h-5 text-indigo-400" />
              </div>
              <span className="text-[10px] text-emerald-400 font-bold mt-1">STATUS: CONFIRMED</span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">DESTINATION</span>
              <h3 className="text-2xl font-black text-white">{booking.toCity}</h3>
            </div>
          </div>

          {/* Passenger & Seat List */}
          <div>
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">
              Travellers & Allocated Seats
            </h4>
            <div className="space-y-2">
              {booking.passengers.map((p, i) => (
                <div key={p.id} className="p-3 bg-slate-950/60 rounded-xl border border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{p.title} {p.firstName} {p.lastName}</span>
                    <span className="text-[11px] text-slate-400">({p.gender}, {p.age} yrs)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    {p.mealPreference && (
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                        {p.mealPreference}
                      </span>
                    )}
                    <span className="font-mono font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                      Seat: {booking.selectedSeats[i] || `S-${i + 1}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Barcode & Security Verification */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <p className="text-slate-400">Payment Verified: <span className="text-white font-bold">{booking.paymentMethod}</span></p>
              <p className="text-slate-400">Total Paid: <span className="text-cyan-400 font-bold">₹{booking.totalAmount}</span></p>
            </div>

            {/* Generated Barcode visual */}
            <div className="flex items-center gap-4">
              <div className="bg-white p-2 rounded-xl">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=75x75&data=${booking.pnr}`}
                  alt="Boarding Pass QR"
                  className="w-14 h-14 object-contain"
                />
              </div>
              <div className="font-mono text-xs tracking-widest text-slate-500 hidden sm:block">
                ||||| | |||| ||| ||||| ||||| ||||
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
