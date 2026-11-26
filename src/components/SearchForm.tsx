import React, { useState } from 'react';
import { 
  Plane, Train, Bus, ArrowLeftRight, Calendar, Users, 
  Search, ChevronDown, Check, ShieldAlert, Sparkles, MapPin, Tag
} from 'lucide-react';
import { CITIES } from '../data/mockCities';
import { TransportType, TripType, City } from '../types';

interface SearchFormProps {
  activeTab: TransportType;
  setActiveTab: (tab: TransportType) => void;
  fromCity: City;
  setFromCity: (city: City) => void;
  toCity: City;
  setToCity: (city: City) => void;
  departDate: string;
  setDepartDate: (date: string) => void;
  returnDate: string;
  setReturnDate: (date: string) => void;
  tripType: TripType;
  setTripType: (type: TripType) => void;
  passengerCount: number;
  setPassengerCount: (count: number) => void;
  cabinClass: string;
  setCabinClass: (cls: string) => void;
  selectedSpecialFare: string;
  setSelectedSpecialFare: (fare: string) => void;
  onSearch: () => void;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  activeTab,
  setActiveTab,
  fromCity,
  setFromCity,
  toCity,
  setToCity,
  departDate,
  setDepartDate,
  returnDate,
  setReturnDate,
  tripType,
  setTripType,
  passengerCount,
  setPassengerCount,
  cabinClass,
  setCabinClass,
  selectedSpecialFare,
  setSelectedSpecialFare,
  onSearch
}) => {
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showPassengerModal, setShowPassengerModal] = useState(false);
  const [searchFromText, setSearchFromText] = useState('');
  const [searchToText, setSearchToText] = useState('');

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const filteredFromCities = CITIES.filter(c => 
    c.name.toLowerCase().includes(searchFromText.toLowerCase()) ||
    c.code.toLowerCase().includes(searchFromText.toLowerCase()) ||
    c.airportOrStationName.toLowerCase().includes(searchFromText.toLowerCase())
  );

  const filteredToCities = CITIES.filter(c => 
    c.name.toLowerCase().includes(searchToText.toLowerCase()) ||
    c.code.toLowerCase().includes(searchToText.toLowerCase()) ||
    c.airportOrStationName.toLowerCase().includes(searchToText.toLowerCase())
  );

  const specialFares = [
    { id: 'regular', label: 'Regular', desc: 'Standard Fares' },
    { id: 'student', label: 'Student', desc: 'Extra Baggage & Discounts' },
    { id: 'senior', label: 'Senior Citizen', desc: 'Up to 50% Base Fare Off' },
    { id: 'armed', label: 'Armed Forces', desc: 'Special Defense Fares' },
    { id: 'doctor', label: 'Doctor & Nurse', desc: 'Exclusive Medical Discount' }
  ];

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-4 -mt-8 sm:-mt-12">
      <div className="glass-card rounded-3xl p-5 sm:p-7 shadow-2xl border border-white/15 relative overflow-hidden backdrop-blur-2xl">
        
        {/* Glow ambient lights behind card */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Controls: Modes & Trip Types */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
          
          {/* Modes: Flight, Train, Bus */}
          <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('flight')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'flight' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Plane className="w-4 h-4" />
              <span>Flights</span>
            </button>

            <button
              onClick={() => setActiveTab('train')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'train' 
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-500/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Train className="w-4 h-4" />
              <span>Trains</span>
            </button>

            <button
              onClick={() => setActiveTab('bus')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'bus' 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bus className="w-4 h-4" />
              <span>Buses</span>
            </button>
          </div>

          {/* Trip Type Radios (One Way, Round Trip) */}
          <div className="flex items-center gap-4 text-xs font-medium text-slate-300">
            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
              <input
                type="radio"
                name="tripType"
                checked={tripType === 'oneWay'}
                onChange={() => setTripType('oneWay')}
                className="w-4 h-4 accent-cyan-500"
              />
              <span>One Way</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer hover:text-white">
              <input
                type="radio"
                name="tripType"
                checked={tripType === 'roundTrip'}
                onChange={() => setTripType('roundTrip')}
                className="w-4 h-4 accent-cyan-500"
              />
              <span>Round Trip</span>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded font-bold border border-cyan-500/30">
                SAVE 10%
              </span>
            </label>
          </div>

        </div>

        {/* Main Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 relative">
          
          {/* FROM CITY */}
          <div className="md:col-span-3 relative">
            <div 
              onClick={() => { setShowFromDropdown(!showFromDropdown); setShowToDropdown(false); }}
              className="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-cyan-500/50 transition-all group"
            >
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                From
              </span>
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors">
                    {fromCity.name}
                  </h3>
                  <p className="text-xs text-slate-400 truncate max-w-[170px]">
                    {fromCity.code} - {fromCity.airportOrStationName.split('/')[0]}
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded-lg">
                  {fromCity.code}
                </span>
              </div>
            </div>

            {/* From Dropdown Autocomplete */}
            {showFromDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 z-50 glass-card bg-slate-900 border border-white/15 rounded-2xl shadow-2xl p-3 max-h-72 overflow-y-auto">
                <input
                  type="text"
                  placeholder="Search city, airport or station..."
                  value={searchFromText}
                  onChange={(e) => setSearchFromText(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 mb-2"
                  autoFocus
                />
                <div className="space-y-1">
                  {filteredFromCities.map(city => (
                    <div
                      key={city.id}
                      onClick={() => {
                        setFromCity(city);
                        setShowFromDropdown(false);
                      }}
                      className="p-2.5 rounded-xl hover:bg-slate-800 cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <div>
                          <p className="font-bold text-white">{city.name}, {city.country}</p>
                          <p className="text-[11px] text-slate-400">{city.airportOrStationName}</p>
                        </div>
                      </div>
                      <span className="font-mono text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded text-[11px]">
                        {city.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* SWAP BUTTON */}
          <div className="md:col-span-1 flex items-center justify-center -my-2 md:my-0 relative z-30">
            <button
              onClick={handleSwapCities}
              title="Swap From and To cities"
              className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white flex items-center justify-center shadow-lg hover:scale-110 active:rotate-180 transition-all duration-300 border border-white/20"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>

          {/* TO CITY */}
          <div className="md:col-span-3 relative">
            <div 
              onClick={() => { setShowToDropdown(!showToDropdown); setShowFromDropdown(false); }}
              className="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-cyan-500/50 transition-all group"
            >
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                To
              </span>
              <div className="flex items-baseline justify-between">
                <div>
                  <h3 className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors">
                    {toCity.name}
                  </h3>
                  <p className="text-xs text-slate-400 truncate max-w-[170px]">
                    {toCity.code} - {toCity.airportOrStationName.split('/')[0]}
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded-lg">
                  {toCity.code}
                </span>
              </div>
            </div>

            {/* To Dropdown Autocomplete */}
            {showToDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 z-50 glass-card bg-slate-900 border border-white/15 rounded-2xl shadow-2xl p-3 max-h-72 overflow-y-auto">
                <input
                  type="text"
                  placeholder="Search city, airport or station..."
                  value={searchToText}
                  onChange={(e) => setSearchToText(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 mb-2"
                  autoFocus
                />
                <div className="space-y-1">
                  {filteredToCities.map(city => (
                    <div
                      key={city.id}
                      onClick={() => {
                        setToCity(city);
                        setShowToDropdown(false);
                      }}
                      className="p-2.5 rounded-xl hover:bg-slate-800 cursor-pointer flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <div>
                          <p className="font-bold text-white">{city.name}, {city.country}</p>
                          <p className="text-[11px] text-slate-400">{city.airportOrStationName}</p>
                        </div>
                      </div>
                      <span className="font-mono text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded text-[11px]">
                        {city.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* DEPARTURE DATE */}
          <div className="md:col-span-3">
            <div className="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-cyan-500/50 transition-all">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Departure Date
              </span>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="bg-transparent text-white font-bold text-sm focus:outline-none cursor-pointer w-full"
                />
              </div>
            </div>
          </div>

          {/* PASSENGERS & CLASS */}
          <div className="md:col-span-2 relative">
            <div 
              onClick={() => setShowPassengerModal(!showPassengerModal)}
              className="glass-input p-3.5 rounded-2xl cursor-pointer hover:border-cyan-500/50 transition-all group"
            >
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Travellers & Class
              </span>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-white group-hover:text-cyan-400 transition-colors">
                    {passengerCount} Traveller{passengerCount > 1 ? 's' : ''}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {activeTab === 'flight' ? cabinClass : activeTab === 'train' ? '3AC / Sleeper' : 'AC Sleeper'}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </div>

            {/* Passenger Selector Modal */}
            {showPassengerModal && (
              <div className="absolute top-full right-0 mt-2 z-50 w-72 glass-card bg-slate-900 border border-white/15 rounded-2xl shadow-2xl p-4">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Select Travellers
                </h4>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-white">Number of Passengers</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPassengerCount(Math.max(1, passengerCount - 1))}
                      className="w-7 h-7 bg-slate-800 rounded-lg text-white font-bold hover:bg-slate-700"
                    >
                      -
                    </button>
                    <span className="font-bold text-cyan-400 w-4 text-center">{passengerCount}</span>
                    <button
                      onClick={() => setPassengerCount(Math.min(9, passengerCount + 1))}
                      className="w-7 h-7 bg-slate-800 rounded-lg text-white font-bold hover:bg-slate-700"
                    >
                      +
                    </button>
                  </div>
                </div>

                {activeTab === 'flight' && (
                  <div>
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Cabin Class
                    </h4>
                    <div className="space-y-1.5">
                      {['Economy', 'Premium Economy', 'Business'].map(cls => (
                        <button
                          key={cls}
                          onClick={() => setCabinClass(cls)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                            cabinClass === cls ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span>{cls}</span>
                          {cabinClass === cls && <Check className="w-3.5 h-3.5" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setShowPassengerModal(false)}
                  className="w-full mt-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Apply Travellers
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Special Fare Categories (MakeMyTrip signature feature) */}
        {activeTab === 'flight' && (
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mr-2">
              <Tag className="w-3.5 h-3.5 text-cyan-400" />
              Special Fares:
            </span>
            {specialFares.map(fare => (
              <button
                key={fare.id}
                onClick={() => setSelectedSpecialFare(fare.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  selectedSpecialFare === fare.id
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-md shadow-cyan-500/10'
                    : 'bg-slate-900/60 text-slate-400 border-white/10 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span>{fare.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Big Search Action Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onSearch}
            className="group relative flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-black text-base rounded-2xl shadow-xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Search className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            <span>SEARCH {activeTab.toUpperCase()}S</span>
            <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
          </button>
        </div>

      </div>
    </div>
  );
};
