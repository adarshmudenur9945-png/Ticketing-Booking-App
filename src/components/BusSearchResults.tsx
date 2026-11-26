import React, { useState } from 'react';
import { Bus, Star, MapPin, ShieldCheck, Wifi, Coffee, Tv, ChevronDown, ChevronUp } from 'lucide-react';
import { Bus as BusType, City } from '../types';

interface BusSearchResultsProps {
  buses: BusType[];
  fromCity: City;
  toCity: City;
  departDate: string;
  onSelectBus: (bus: BusType) => void;
}

export const BusSearchResults: React.FC<BusSearchResultsProps> = ({
  buses,
  fromCity,
  toCity,
  departDate,
  onSelectBus,
}) => {
  const [expandedBusId, setExpandedBusId] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Route Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-slate-900/60 p-5 rounded-3xl border border-white/10 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-3">
            <span>{fromCity.name}</span>
            <Bus className="w-5 h-5 text-emerald-400" />
            <span>{toCity.name}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Travel Date: <span className="text-emerald-400 font-bold">{departDate}</span> • AC Sleeper & Seater Buses
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {buses.map((bus) => {
          const isExpanded = expandedBusId === bus.id;

          return (
            <div
              key={bus.id}
              className="glass-card rounded-3xl p-6 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 shadow-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                
                {/* Operator info */}
                <div className="min-w-[220px]">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-black text-white">{bus.operatorName}</h3>
                    <span className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {bus.rating}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{bus.busType}</p>
                </div>

                {/* Timing */}
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-base font-black text-white">{bus.departureTime}</p>
                    <p className="text-xs text-slate-400">{fromCity.name}</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-slate-400 font-bold">{bus.duration}</span>
                    <div className="w-20 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-500 my-1" />
                  </div>
                  <div>
                    <p className="text-base font-black text-white">{bus.arrivalTime}</p>
                    <p className="text-xs text-slate-400">{toCity.name}</p>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="text-right">
                  <span className="text-2xl font-black text-emerald-400">₹{bus.price}</span>
                  <p className="text-[10px] text-slate-400 mb-2">
                    {bus.seatsAvailable} Seats Available
                  </p>

                  <button
                    onClick={() => onSelectBus(bus)}
                    className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs rounded-xl shadow-md shadow-emerald-500/20 hover:scale-105 transition-all"
                  >
                    SELECT SEATS
                  </button>
                </div>

              </div>

              {/* Amenities & Boarding toggle */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  {bus.amenities.map(a => (
                    <span key={a} className="bg-slate-950 px-2 py-0.5 rounded text-[10px] text-slate-300">
                      {a}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setExpandedBusId(isExpanded ? null : bus.id)}
                  className="flex items-center gap-1 text-emerald-400 font-bold hover:underline"
                >
                  <span>Boarding & Dropping Points</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div className="mt-4 p-4 bg-slate-950 rounded-2xl border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <h4 className="font-bold text-white mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      Boarding Points ({fromCity.name})
                    </h4>
                    <ul className="space-y-1 text-slate-400">
                      {bus.boardingPoints.map(bp => (
                        <li key={bp}>• {bp}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-white mb-2 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-400" />
                      Dropping Points ({toCity.name})
                    </h4>
                    <ul className="space-y-1 text-slate-400">
                      {bus.droppingPoints.map(dp => (
                        <li key={dp}>• {dp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
};
