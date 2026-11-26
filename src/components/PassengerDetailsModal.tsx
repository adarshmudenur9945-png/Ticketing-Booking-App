import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, ArrowRight, X } from 'lucide-react';
import { Passenger, TransportType } from '../types';

interface PassengerDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  passengerCount: number;
  selectedSeats: string[];
  transportType: TransportType;
  onSubmitPassengers: (passengers: Passenger[], contactEmail: string, contactPhone: string) => void;
}

const buildInitialPassengers = (count: number, selectedSeats: string[]): Passenger[] =>
  Array.from({ length: count }).map((_, i) => ({
    id: `p-${i + 1}`,
    title: 'Mr',
    firstName: i === 0 ? 'Adarsh' : '',
    lastName: i === 0 ? 'Mudenur' : '',
    age: 26,
    gender: 'Male',
    seatNumber: selectedSeats[i] || `Seat ${i + 1}`,
    mealPreference: 'Veg Meal',
    berthPreference: 'Lower Berth'
  }));

export const PassengerDetailsModal: React.FC<PassengerDetailsModalProps> = ({
  isOpen,
  onClose,
  passengerCount,
  selectedSeats,
  transportType,
  onSubmitPassengers,
}) => {
  const [passengers, setPassengers] = useState<Passenger[]>(() =>
    buildInitialPassengers(passengerCount, selectedSeats)
  );
  const [contactEmail, setContactEmail] = useState('adarsh.mudenur@gmail.com');
  const [contactPhone, setContactPhone] = useState('+91 99450 12345');

  useEffect(() => {
    if (!isOpen) return;
    setPassengers((prev) =>
      Array.from({ length: passengerCount }).map((_, i) => ({
        ...(prev[i] || buildInitialPassengers(passengerCount, selectedSeats)[i]),
        id: `p-${i + 1}`,
        seatNumber: selectedSeats[i] || `Seat ${i + 1}`,
      }))
    );
  }, [isOpen, passengerCount, selectedSeats]);

  if (!isOpen) return null;

  const handlePassengerChange = (index: number, field: keyof Passenger, value: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitPassengers(passengers, contactEmail, contactPhone);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-card bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <User className="w-5 h-5 text-cyan-400" />
              Passenger & Contact Details
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Enter government ID verified details for all {passengerCount} traveller(s)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Passenger Forms */}
          {passengers.map((p, idx) => (
            <div key={p.id} className="p-4 bg-slate-950/80 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-cyan-400 uppercase tracking-wider">
                  Passenger {idx + 1} ({selectedSeats[idx] ? `Seat ${selectedSeats[idx]}` : `Seat ${idx + 1}`})
                </span>
                {idx === 0 && (
                  <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded font-bold border border-cyan-500/30">
                    Primary Booker
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                
                {/* Title */}
                <div className="sm:col-span-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Title</label>
                  <select
                    value={p.title}
                    onChange={(e) => handlePassengerChange(idx, 'title', e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Ms">Ms</option>
                  </select>
                </div>

                {/* First Name */}
                <div className="sm:col-span-5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={p.firstName}
                    onChange={(e) => handlePassengerChange(idx, 'firstName', e.target.value)}
                    placeholder="First Name"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Last Name */}
                <div className="sm:col-span-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={p.lastName}
                    onChange={(e) => handlePassengerChange(idx, 'lastName', e.target.value)}
                    placeholder="Last Name"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Age</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={p.age}
                    onChange={(e) => handlePassengerChange(idx, 'age', Number(e.target.value))}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Gender</label>
                  <select
                    value={p.gender}
                    onChange={(e) => handlePassengerChange(idx, 'gender', e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {transportType === 'flight' && (
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1">In-Flight Meal</label>
                    <select
                      value={p.mealPreference}
                      onChange={(e) => handlePassengerChange(idx, 'mealPreference', e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Veg Meal">Veg Meal (Chef Special)</option>
                      <option value="Non-Veg Meal">Non-Veg Chicken Meal</option>
                      <option value="Jain Meal">Jain Special Meal</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Contact Details */}
          <div className="p-4 bg-slate-950/80 rounded-2xl border border-white/10 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Contact & E-Ticket Delivery Info
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-cyan-400" /> Email Address
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase block mb-1 flex items-center gap-1">
                  <Phone className="w-3 h-3 text-cyan-400" /> Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300 hover:bg-slate-750"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2"
            >
              <span>PROCEED TO PAYMENT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
