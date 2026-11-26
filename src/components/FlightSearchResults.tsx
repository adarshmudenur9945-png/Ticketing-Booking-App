import React, { useState } from 'react';
import { 
  Plane, SlidersHorizontal, ArrowUpDown, Clock, Luggage, 
  Utensils, ShieldCheck, ChevronDown, ChevronUp, Sparkles, Check
} from 'lucide-react';
import { Flight, City } from '../types';

interface FlightSearchResultsProps {
  flights: Flight[];
  fromCity: City;
  toCity: City;
  departDate: string;
  onSelectFlight: (flight: Flight) => void;
}

export const FlightSearchResults: React.FC<FlightSearchResultsProps> = ({
  flights,
  fromCity,
  toCity,
  departDate,
  onSelectFlight,
}) => {
  const [maxPrice, setMaxPrice] = useState<number>(8000);
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'departure'>('price');
  const [expandedFlightId, setExpandedFlightId] = useState<string | null>(null);

  const toggleAirline = (airline: string) => {
    if (selectedAirlines.includes(airline)) {
      setSelectedAirlines(selectedAirlines.filter(a => a !== airline));
    } else {
      setSelectedAirlines([...selectedAirlines, airline]);
    }
  };

  const filteredFlights = flights
    .filter(f => f.price <= maxPrice)
    .filter(f => selectedAirlines.length === 0 || selectedAirlines.includes(f.airlineName))
    .sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'departure') return a.departureTime.localeCompare(b.departureTime);
      return 0;
    });

  const uniqueAirlines = Array.from(new Set(flights.map(f => f.airlineName)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Route Header summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-slate-900/60 p-5 rounded-3xl border border-white/10 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-3">
            <span>{fromCity.name} ({fromCity.code})</span>
            <Plane className="w-5 h-5 text-cyan-400" />
            <span>{toCity.name} ({toCity.code})</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Departure: <span className="text-cyan-400 font-bold">{departDate}</span> • Showing {filteredFlights.length} Flights
          </p>
        </div>

        {/* Sort Buttons */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-white/10 text-xs">
          <span className="text-slate-500 font-bold px-2 flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort By:
          </span>
          <button
            onClick={() => setSortBy('price')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
              sortBy === 'price' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Cheapest
          </button>
          <button
            onClick={() => setSortBy('departure')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
              sortBy === 'departure' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Departure Time
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filter Sidebar */}
        <div className="space-y-6 glass-card p-5 rounded-3xl h-fit border border-white/10">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="font-black text-sm text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              Filters
            </h3>
            <button 
              onClick={() => { setMaxPrice(8000); setSelectedAirlines([]); }}
              className="text-[11px] text-cyan-400 hover:underline font-bold"
            >
              Reset All
            </button>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-slate-400 font-semibold">Max Ticket Price:</span>
              <span className="text-cyan-400 font-extrabold">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="3000"
              max="8000"
              step="250"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Airlines Checkboxes */}
          <div>
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
              Airlines
            </h4>
            <div className="space-y-2">
              {uniqueAirlines.map(airline => (
                <label key={airline} className="flex items-center justify-between text-xs cursor-pointer hover:text-white text-slate-300 p-1.5 rounded-xl hover:bg-slate-800/60">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedAirlines.includes(airline)}
                      onChange={() => toggleAirline(airline)}
                      className="w-4 h-4 accent-cyan-500 rounded"
                    />
                    <span>{airline}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Flight List Cards */}
        <div className="lg:col-span-3 space-y-4">
          {filteredFlights.length === 0 ? (
            <div className="glass-card p-12 rounded-3xl text-center">
              <Plane className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-white">No Flights Found</h3>
              <p className="text-xs text-slate-400 mt-1">Try adjusting your price range or airline filters.</p>
            </div>
          ) : (
            filteredFlights.map((flight) => {
              const isExpanded = expandedFlightId === flight.id;

              return (
                <div 
                  key={flight.id}
                  className="glass-card rounded-3xl p-5 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    
                    {/* Airline & Code */}
                    <div className="flex items-center gap-4 min-w-[180px]">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-2xl shadow-inner">
                        {flight.airlineLogo}
                      </div>
                      <div>
                        <h4 className="font-black text-white text-base group-hover:text-cyan-400 transition-colors">
                          {flight.airlineName}
                        </h4>
                        <p className="text-xs text-slate-400 font-mono">
                          {flight.flightCode} • {flight.flightModel}
                        </p>
                      </div>
                    </div>

                    {/* Flight Duration Timeline */}
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-lg font-black text-white">{flight.departureTime}</p>
                        <p className="text-xs text-slate-400 font-bold">{flight.fromCode}</p>
                      </div>

                      <div className="flex flex-col items-center">
                        <span className="text-[10px] text-slate-400 font-bold mb-1">{flight.duration}</span>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-cyan-400" />
                          <div className="w-16 sm:w-24 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500" />
                          <Plane className="w-3.5 h-3.5 text-indigo-400" />
                        </div>
                        <span className="text-[10px] text-emerald-400 font-bold mt-1">Direct Non-Stop</span>
                      </div>

                      <div>
                        <p className="text-lg font-black text-white">{flight.arrivalTime}</p>
                        <p className="text-xs text-slate-400 font-bold">{flight.toCode}</p>
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="text-right">
                      <div className="flex items-baseline justify-end gap-2">
                        <span className="text-xs text-slate-500 line-through">₹{flight.originalPrice}</span>
                        <span className="text-2xl font-black text-cyan-400">₹{flight.price}</span>
                      </div>
                      <p className="text-[10px] text-emerald-400 font-bold mb-2">
                        {flight.seatsRemaining} seats left at this fare!
                      </p>

                      <button
                        onClick={() => onSelectFlight(flight)}
                        className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs rounded-xl shadow-md shadow-cyan-500/20 hover:scale-105 transition-all"
                      >
                        BOOK FLIGHT
                      </button>
                    </div>

                  </div>

                  {/* Amenities Bar */}
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Luggage className="w-3.5 h-3.5 text-cyan-400" /> {flight.baggage}
                      </span>
                      {flight.mealIncluded && (
                        <span className="flex items-center gap-1 text-emerald-400">
                          <Utensils className="w-3.5 h-3.5" /> Free Meal Included
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
