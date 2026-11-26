import React, { useState } from 'react';
import { 
  CreditCard, QrCode, Tag, ArrowRight, 
  X, Lock, Loader2, Building2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MOCK_COUPONS } from '../data/mockCoupons';
import { Coupon } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  basePrice: number;
  passengerCount: number;
  itemTitle: string;
  onPaymentSuccess: (finalAmount: number, discountAmount: number, paymentMethod: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  basePrice,
  passengerCount,
  itemTitle,
  onPaymentSuccess,
}) => {
  const [paymentTab, setPaymentTab] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardHolder] = useState('ADARSH MUDENUR');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('•••');

  if (!isOpen) return null;

  const subtotal = basePrice * passengerCount;
  const taxesAndFees = Math.round(subtotal * 0.12); // 12% tax & conv fee

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  const finalTotal = Math.max(0, subtotal + taxesAndFees - discountAmount);

  const handleApplyCoupon = () => {
    setCouponError('');
    const found = MOCK_COUPONS.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (found) {
      if (subtotal >= found.minAmount) {
        setAppliedCoupon(found);
      } else {
        setCouponError(`Minimum booking amount for code ${found.code} is ₹${found.minAmount}`);
      }
    } else {
      setCouponError('Invalid coupon code. Try MMTOFFER, FLYHIGH, or FIRSTTRIP');
    }
  };

  const handlePayNow = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      
      // Trigger celebrate confetti!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      const method = paymentTab === 'upi' ? 'UPI (GPay/PhonePe)' : paymentTab === 'card' ? 'Visa Credit Card' : `${selectedBank} NetBanking`;
      onPaymentSuccess(finalTotal, discountAmount, method);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-card bg-slate-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-white">Secure Checkout</h3>
              <span className="flex items-center gap-1 text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-500/30">
                <Lock className="w-3 h-3 text-emerald-400" /> 256-bit Encrypted
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Booking: <span className="text-cyan-400 font-bold">{itemTitle}</span> ({passengerCount} passenger{passengerCount > 1 ? 's' : ''})
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left Column: Payment Methods */}
          <div className="md:col-span-7 space-y-5">
            
            {/* Payment Method Tabs */}
            <div className="flex bg-slate-950 p-1.5 rounded-2xl border border-white/10">
              <button
                onClick={() => setPaymentTab('upi')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                  paymentTab === 'upi' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <QrCode className="w-4 h-4" />
                <span>UPI / QR</span>
              </button>

              <button
                onClick={() => setPaymentTab('card')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                  paymentTab === 'card' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Card</span>
              </button>

              <button
                onClick={() => setPaymentTab('netbanking')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
                  paymentTab === 'netbanking' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>NetBanking</span>
              </button>
            </div>

            {/* UPI Tab View */}
            {paymentTab === 'upi' && (
              <div className="p-5 bg-slate-950 rounded-2xl border border-white/10 text-center space-y-4">
                <div className="w-44 h-44 mx-auto bg-white p-3 rounded-2xl shadow-xl flex items-center justify-center relative group">
                  {/* Generated QR Code visual */}
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=upi://pay?pa=trippulse@icici&pn=TripPulse%20Bookings"
                    alt="UPI QR Code"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-all rounded-2xl" />
                </div>
                <p className="text-xs font-bold text-slate-300">
                  Scan QR with GPay, PhonePe, Paytm or BHIM
                </p>
                <div className="flex justify-center gap-2 text-[11px]">
                  <span className="bg-slate-800 px-3 py-1 rounded-xl text-slate-300 border border-white/10">Google Pay</span>
                  <span className="bg-slate-800 px-3 py-1 rounded-xl text-slate-300 border border-white/10">PhonePe</span>
                  <span className="bg-slate-800 px-3 py-1 rounded-xl text-slate-300 border border-white/10">Paytm</span>
                </div>
              </div>
            )}

            {/* Card Tab View */}
            {paymentTab === 'card' && (
              <div className="p-5 bg-slate-950 rounded-2xl border border-white/10 space-y-4">
                {/* 3D Card Visual */}
                <div className="w-full h-40 bg-gradient-to-tr from-cyan-600 via-blue-600 to-indigo-700 rounded-2xl p-4 text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold tracking-widest">TRIPPULSE CARD</span>
                    <span className="text-sm font-black italic">VISA</span>
                  </div>
                  <div className="font-mono text-lg tracking-widest my-2">
                    {cardNumber}
                  </div>
                  <div className="flex justify-between text-xs">
                    <div>
                      <p className="text-[9px] opacity-70">CARD HOLDER</p>
                      <p className="font-bold">{cardHolder}</p>
                    </div>
                    <div>
                      <p className="text-[9px] opacity-70">EXPIRES</p>
                      <p className="font-bold">{cardExpiry}</p>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-400 block mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-slate-400 block mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">CVV Security Code</label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* NetBanking View */}
            {paymentTab === 'netbanking' && (
              <div className="p-5 bg-slate-950 rounded-2xl border border-white/10 space-y-3">
                <p className="text-xs font-bold text-slate-300">Select Popular Indian Banks:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map(bank => (
                    <button
                      type="button"
                      key={bank}
                      onClick={() => setSelectedBank(bank)}
                      className={`p-3 bg-slate-900 hover:bg-slate-850 rounded-xl border text-left font-semibold transition-all ${
                        selectedBank === bank
                          ? 'border-cyan-500 text-cyan-400'
                          : 'border-white/10 text-slate-200 hover:border-cyan-500/50'
                      }`}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Price Breakdown & Coupon */}
          <div className="md:col-span-5 space-y-5">
            
            {/* Coupon Code Box */}
            <div className="p-4 bg-slate-950 rounded-2xl border border-white/10 space-y-3">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-cyan-400" /> Apply Coupon Code
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. MMTOFFER"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-bold rounded-xl border border-white/10"
                >
                  Apply
                </button>
              </div>

              {appliedCoupon && (
                <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                  <span className="font-bold">✓ {appliedCoupon.code} Applied</span>
                  <button 
                    onClick={() => setAppliedCoupon(null)}
                    className="text-[10px] text-slate-400 hover:text-white underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {couponError && (
                <p className="text-[11px] text-red-400 font-medium">{couponError}</p>
              )}
            </div>

            {/* Price Summary */}
            <div className="p-5 bg-slate-950 rounded-2xl border border-white/10 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Price Breakdown
              </h4>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Base Fare ({passengerCount} pax)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes & Partner Fees</span>
                  <span>₹{taxesAndFees}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>Discount ({appliedCoupon.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-sm font-extrabold text-white">Grand Total</span>
                <span className="text-2xl font-black text-cyan-400">₹{finalTotal}</span>
              </div>
            </div>

            {/* Pay Button */}
            <button
              disabled={isProcessing}
              onClick={handlePayNow}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-cyan-500/30 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <span>PAY ₹{finalTotal} & CONFIRM</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
