import { Coupon } from '../types';

export const MOCK_COUPONS: Coupon[] = [
  {
    code: 'MMTOFFER',
    description: 'Get 15% instant discount up to ₹1,200 on all bookings',
    discountType: 'percentage',
    discountValue: 15,
    minAmount: 1000,
    applicableType: 'all'
  },
  {
    code: 'FLYHIGH',
    description: 'Flat ₹1,000 OFF on domestic flight bookings',
    discountType: 'fixed',
    discountValue: 1000,
    minAmount: 3500,
    applicableType: 'flight'
  },
  {
    code: 'TRAINNEW',
    description: 'Flat ₹200 OFF + Zero convenience fee on train tickets',
    discountType: 'fixed',
    discountValue: 200,
    minAmount: 500,
    applicableType: 'train'
  },
  {
    code: 'BUSSPECIAL',
    description: 'Get 20% OFF up to ₹300 on bus tickets',
    discountType: 'percentage',
    discountValue: 20,
    minAmount: 400,
    applicableType: 'bus'
  },
  {
    code: 'FIRSTTRIP',
    description: 'Flat ₹500 discount for new users',
    discountType: 'fixed',
    discountValue: 500,
    minAmount: 1500,
    applicableType: 'all'
  }
];
