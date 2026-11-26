import React, { useState } from 'react';
import { Train, Clock, ShieldCheck, Check, Sparkles, AlertCircle } from 'lucide-react';
import { Train as TrainType, City } from '../types';

interface TrainSearchResultsProps {
  trains: TrainType[];
  fromCity: City;
  toCity: City;
  departDate: string;
  onSelectTrainClass: (train: TrainType, classCode: string, price: number) => void;
}

export const TrainSearchResults: React.FC<TrainSearchResultsProps> = ({
  trains,
  fromCity,
  toCity,
  departDate,
  onSelectTrainClass,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Route Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-slate-900/60 p-5 rounded-3xl border border-white/10 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-3">
            <span>{fromCity.name} ({fromCity.code})</span>
            <Train className="w-5 h-5 text-amber-400" />
            <span>{toCity.name} ({toCity.code})</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Date: <span className="text-amber-400 font-bold">{departDate}</span> • Official IRCTC Partner Listing
          </p>
        </div>
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-300">
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>IRCTC Express Bookings Authorized</span>
        </div>
      </div>

      <div className="space-y-6">
        {trains.map((train) => (
          <div
            key={train.id}
            className="glass-card rounded-3xl p-6 border border-white/10 hover:border-amber-500/40 transition-all duration-300 shadow-xl"
          >
            {/* Train Header Info */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-black text-white">{train.trainName}</h3>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2.5 py-0.5 rounded-lg border border-amber-500/30">
                    #{train.trainNumber}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Runs on: {train.runsOn.join(', ')} • Distance: {train.distanceKm} km
                </p>
              </div>

              {/* Timing */}
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-lg font-black text-white">{train.departureTime}</p>
                  <p className="text-xs text-slate-400 font-bold">{train.fromCode}</p>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] text-slate-400 font-bold">{train.duration}</span>
                  <div className="w-20 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 my-1" />
                </div>
                <div>
                  <p className="text-lg font-black text-white">{train.arrivalTime}</p>
                  <p className="text-xs text-slate-400 font-bold">{train.toCode}</p>
                </div>
              </div>
            </div>

            {/* Classes Availability Grid */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Select Class & Check Availability:
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {train.classes.map((cls) => {
                  const isAvailable = cls.status === 'AVAILABLE';

                  return (
                    <div
                      key={cls.code}
                      onClick={() => onSelectTrainClass(train, cls.code, cls.price)}
                      className="bg-slate-950 border border-white/10 hover:border-amber-400 rounded-2xl p-3.5 cursor-pointer transition-all hover:scale-105 group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-black text-white group-hover:text-amber-400">
                          {cls.code}
                        </span>
                        <span className="text-sm font-black text-amber-400">
                          ₹{cls.price}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mb-2">{cls.name}</p>
                      
                      {/* Availability status badge */}
                      <div className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                        isAvailable 
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' 
                          : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                      }`}>
                        <Check className="w-3 h-3" />
                        <span>{cls.status} {cls.statusCount ? `- ${cls.statusCount}` : ''}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
