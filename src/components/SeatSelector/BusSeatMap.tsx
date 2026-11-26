import React, { useState } from 'react';
import { Bus, User, Heart } from 'lucide-react';

interface BusSeatMapProps {
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  maxSeats: number;
}

export const BusSeatMap: React.FC<BusSeatMapProps> = ({
  selectedSeats,
  onToggleSeat,
  maxSeats,
}) => {
  const [deckTab, setDeckTab] = useState<'lower' | 'upper'>('lower');

  // Bus sleeper and seater seats mock data
  const lowerDeckSeats = [
    { id: 'L1', type: 'sleeper', price: 1199, isBooked: false, isLadies: false },
    { id: 'L2', type: 'sleeper', price: 1199, isBooked: true, isLadies: true },
    { id: 'L3', type: 'seater', price: 999, isBooked: false, isLadies: false },
    { id: 'L4', type: 'seater', price: 999, isBooked: false, isLadies: false },
    { id: 'L5', type: 'sleeper', price: 1199, isBooked: false, isLadies: false },
    { id: 'L6', type: 'sleeper', price: 1199, isBooked: false, isLadies: true },
    { id: 'L7', type: 'seater', price: 999, isBooked: true, isLadies: false },
    { id: 'L8', type: 'seater', price: 999, isBooked: false, isLadies: false },
  ];

  const upperDeckSeats = [
    { id: 'U1', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
    { id: 'U2', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
    { id: 'U3', type: 'sleeper', price: 1299, isBooked: true, isLadies: false },
    { id: 'U4', type: 'sleeper', price: 1299, isBooked: false, isLadies: true },
    { id: 'U5', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
    { id: 'U6', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
    { id: 'U7', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
    { id: 'U8', type: 'sleeper', price: 1299, isBooked: false, isLadies: false },
  ];

  const currentSeats = deckTab === 'lower' ? lowerDeckSeats : upperDeckSeats;

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 border border-white/10 shadow-2xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            🚌 Bus Deck Seat & Sleeper Layout
            <span className="text-xs font-normal text-slate-400">
              ({selectedSeats.length} of {maxSeats} selected)
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            Switch between Lower Deck (Seater/Sleeper) & Upper Deck (Sleeper Berths)
          </p>
        </div>

        {/* Deck Switcher */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setDeckTab('lower')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              deckTab === 'lower'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Lower Deck
          </button>
          <button
            onClick={() => setDeckTab('upper')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              deckTab === 'upper'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Upper Deck
          </button>
        </div>
      </div>

      {/* Bus Layout Frame */}
      <div className="max-w-sm mx-auto bg-slate-950 rounded-3xl p-5 border-2 border-slate-800 shadow-inner">
        {/* Driver Cabin */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-800">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            FRONT / DRIVER
          </span>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400">
            <Bus className="w-4 h-4" />
          </div>
        </div>

        {/* Bus Seats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {currentSeats.map((seat) => {
            const isSelected = selectedSeats.includes(seat.id);

            return (
              <button
                key={seat.id}
                disabled={seat.isBooked}
                onClick={() => onToggleSeat(seat.id)}
                className={`p-3 rounded-2xl flex flex-col items-center justify-center border text-xs font-bold transition-all ${
                  seat.isBooked
                    ? 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed opacity-50'
                    : isSelected
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 ring-2 ring-emerald-400 shadow-lg scale-105'
                    : seat.isLadies
                    ? 'bg-pink-950/40 border-pink-500/40 text-pink-300 hover:border-pink-400'
                    : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-emerald-500/50'
                }`}
              >
                <div className="flex items-center gap-1 mb-1">
                  <span>{seat.id}</span>
                  {seat.isLadies && <Heart className="w-3 h-3 text-pink-400 fill-pink-400" />}
                </div>
                <span className="text-[10px] text-slate-400">
                  {seat.type.toUpperCase()} - ₹{seat.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
