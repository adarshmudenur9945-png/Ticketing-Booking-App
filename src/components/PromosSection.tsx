import React from 'react';
import { Tag, Sparkles, ShieldCheck, CreditCard, ArrowRight, Percent } from 'lucide-react';
import { MOCK_COUPONS } from '../data/mockCoupons';

export const PromosSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            Offers & Bank Discounts
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Exclusive MakeMyTrip style promotional vouchers and instant bank offers
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {MOCK_COUPONS.slice(0, 3).map((coupon, i) => {
          const colors = [
            'from-blue-600/30 via-indigo-900/40 to-slate-900 border-blue-500/30',
            'from-amber-600/30 via-orange-900/40 to-slate-900 border-amber-500/30',
            'from-emerald-600/30 via-teal-900/40 to-slate-900 border-emerald-500/30'
          ];

          return (
            <div
              key={coupon.code}
              className={`glass-card bg-gradient-to-br ${colors[i % colors.length]} border rounded-3xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-all shadow-xl`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-slate-950/80 text-cyan-300 font-mono font-extrabold text-xs rounded-xl border border-white/10 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-cyan-400" />
                  {coupon.code}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  INSTANT SAVINGS
                </span>
              </div>

              <h3 className="text-base font-extrabold text-white mb-1">
                {coupon.description}
              </h3>
              <p className="text-xs text-slate-400">
                Applicable on bookings above ₹{coupon.minAmount}
              </p>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-cyan-400 font-bold flex items-center gap-1">
                  Copy Code
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
