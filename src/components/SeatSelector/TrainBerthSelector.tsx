import React from 'react';
import { Train, Info, ShieldCheck } from 'lucide-react';

interface TrainBerthSelectorProps {
  selectedBerth: string;
  onSelectBerth: (berth: string) => void;
  selectedCoachClass: string;
}

export const TrainBerthSelector: React.FC<TrainBerthSelectorProps> = ({
  selectedBerth,
  onSelectBerth,
  selectedCoachClass,
}) => {
  const berths = [
    { id: 'LB', title: 'Lower Berth (LB)', desc: 'Preferred for senior citizens & comfortable view' },
    { id: 'MB', title: 'Middle Berth (MB)', desc: 'Foldable middle sleeper berth' },
    { id: 'UB', title: 'Upper Berth (UB)', desc: 'Undisturbed top sleeper berth with dedicated light' },
    { id: 'SL', title: 'Side Lower (SL)', desc: 'Window view table convertible berth' },
    { id: 'SU', title: 'Side Upper (SU)', desc: 'Single side upper berth with privacy' }
  ];

  return (
    <div className="bg-slate-900/90 rounded-3xl p-6 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            🚆 IRCTC Berth & Coach Preference
          </h3>
          <p className="text-xs text-slate-400">
            Selected Class: <span className="text-amber-400 font-bold">{selectedCoachClass}</span>
          </p>
        </div>
        <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
          IRCTC Confirmed Choice Allocation
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {berths.map((berth) => {
          const isSelected = selectedBerth === berth.id;

          return (
            <div
              key={berth.id}
              onClick={() => onSelectBerth(berth.id)}
              className={`p-4 rounded-2xl cursor-pointer border transition-all ${
                isSelected
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-400 text-slate-950 shadow-lg scale-[1.02]'
                  : 'bg-slate-950 border-white/10 hover:border-amber-500/50 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-extrabold text-sm">{berth.title}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                  isSelected ? 'bg-slate-950 text-amber-300' : 'bg-slate-800 text-slate-400'
                }`}>
                  {berth.id}
                </span>
              </div>
              <p className={`text-xs ${isSelected ? 'text-slate-950 font-medium' : 'text-slate-400'}`}>
                {berth.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
