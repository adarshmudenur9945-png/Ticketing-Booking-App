import React from 'react';
import { Check, Info, Sparkles } from 'lucide-react';
import { Seat } from '../../types';

interface FlightSeatMapProps {
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  maxSeats: number;
}

export const FlightSeatMap: React.FC<FlightSeatMapProps> = ({
  selectedSeats,
  onToggleSeat,
  maxSeats,
}) => {
  // Generate 8 rows of 6 seats (A, B, C | D, E, F)
  const rows = [1, 2, 3, 4, 5, 6, 7, 8];
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];

  // Booked seats mock
  const bookedSeatsList = ['1A', '2C', '3D', '5B', '6F', '7A'];

  const getSeatPrice = (row: number, col: string) => {
    if (row === 1) return 500; // Extra legroom
    if (col === 'A' || col === 'F') return 350; // Window
    if (col === 'C' || col === 'D') return 200; // Aisle
    return 0; // Free middle seat
  };

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            ✈️ Select Cabin Seats
            <span className="text-xs font-normal text-slate-400">
              ({selectedSeats.length} of {maxSeats} selected)
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            Window (A/F), Aisle (C/D) & Extra Legroom seats available
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-slate-800 border border-slate-600" />
            <span className="text-slate-400">Free</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-cyan-900/60 border border-cyan-500/50" />
            <span className="text-cyan-300">Paid</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-gradient-to-r from-cyan-500 to-blue-600" />
            <span className="text-white font-bold">Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-slate-950 border border-red-500/30 opacity-40 cursor-not-allowed" />
            <span className="text-slate-500">Booked</span>
          </div>
        </div>
      </div>

      {/* Airplane Fuselage Visual */}
      <div className="max-w-md mx-auto bg-slate-950/80 rounded-[40px] p-6 border-2 border-slate-800 relative shadow-inner">
        {/* Cockpit Front Nose Indicator */}
        <div className="flex flex-col items-center mb-6 text-slate-500 text-xs font-semibold">
          <div className="w-16 h-8 rounded-t-full bg-slate-800/60 border-t border-slate-700 flex items-center justify-center text-[10px] text-cyan-400">
            COCKPIT
          </div>
        </div>

        {/* Seat Rows Grid */}
        <div className="space-y-3">
          {rows.map((row) => {
            const isEmergencyRow = row === 4;
            return (
              <div key={row} className="relative">
                {isEmergencyRow && (
                  <div className="text-[10px] text-amber-400 font-bold tracking-widest text-center my-1 bg-amber-500/10 py-0.5 rounded border border-amber-500/20">
                    EMERGENCY EXIT ROW (EXTRA LEGROOM)
                  </div>
                )}
                
                <div className="flex items-center justify-between gap-2">
                  
                  {/* Left 3 seats (A, B, C) */}
                  <div className="flex items-center gap-2">
                    {['A', 'B', 'C'].map((col) => {
                      const seatId = `${row}${col}`;
                      const isBooked = bookedSeatsList.includes(seatId);
                      const isSelected = selectedSeats.includes(seatId);
                      const price = getSeatPrice(row, col);

                      return (
                        <button
                          key={seatId}
                          disabled={isBooked}
                          onClick={() => onToggleSeat(seatId)}
                          className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center text-xs font-bold transition-all ${
                            isBooked
                              ? 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed opacity-40'
                              : isSelected
                              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 ring-2 ring-cyan-400 scale-105 shadow-lg shadow-cyan-500/40'
                              : price > 0
                              ? 'bg-slate-900 border border-cyan-500/40 text-cyan-300 hover:border-cyan-400'
                              : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-750 hover:text-white'
                          }`}
                        >
                          <span>{seatId}</span>
                          {price > 0 && !isSelected && (
                            <span className="text-[8px] opacity-70">₹{price}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Aisle Spacer & Row Number */}
                  <div className="w-8 text-center text-xs font-extrabold text-slate-500 font-mono">
                    {row}
                  </div>

                  {/* Right 3 seats (D, E, F) */}
                  <div className="flex items-center gap-2">
                    {['D', 'E', 'F'].map((col) => {
                      const seatId = `${row}${col}`;
                      const isBooked = bookedSeatsList.includes(seatId);
                      const isSelected = selectedSeats.includes(seatId);
                      const price = getSeatPrice(row, col);

                      return (
                        <button
                          key={seatId}
                          disabled={isBooked}
                          onClick={() => onToggleSeat(seatId)}
                          className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center text-xs font-bold transition-all ${
                            isBooked
                              ? 'bg-slate-950 border border-slate-800 text-slate-600 cursor-not-allowed opacity-40'
                              : isSelected
                              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 ring-2 ring-cyan-400 scale-105 shadow-lg shadow-cyan-500/40'
                              : price > 0
                              ? 'bg-slate-900 border border-cyan-500/40 text-cyan-300 hover:border-cyan-400'
                              : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-750 hover:text-white'
                          }`}
                        >
                          <span>{seatId}</span>
                          {price > 0 && !isSelected && (
                            <span className="text-[8px] opacity-70">₹{price}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
