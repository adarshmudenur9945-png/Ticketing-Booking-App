export type TransportType = 'flight' | 'train' | 'bus';
export type TripType = 'oneWay' | 'roundTrip' | 'multiCity';

export interface City {
  id: string;
  name: string;
  code: string;
  city: string;
  country: string;
  airportOrStationName: string;
  type: ('flight' | 'train' | 'bus')[];
}

export interface Flight {
  id: string;
  airlineName: string;
  airlineLogo: string;
  flightCode: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number; // 0 for Direct, 1, 2
  stopCities?: string[];
  price: number;
  originalPrice: number;
  seatsRemaining: number;
  cabinClass: 'Economy' | 'Premium Economy' | 'Business';
  baggage: string;
  mealIncluded: boolean;
  refundable: boolean;
  flightModel: string;
}

export interface Train {
  id: string;
  trainName: string;
  trainNumber: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  runsOn: string[]; // ['Mon', 'Tue', ...]
  classes: {
    code: '1A' | '2A' | '3A' | '3E' | 'SL';
    name: string;
    price: number;
    status: 'AVAILABLE' | 'RAC' | 'WL';
    statusCount?: number;
  }[];
  distanceKm: number;
  pantryAvailable: boolean;
  rating: number;
}

export interface Bus {
  id: string;
  operatorName: string;
  busType: string; // 'A/C Sleeper (2+1)', 'Scania Multi-Axle Seater'
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  rating: number;
  totalReviews: number;
  seatsAvailable: number;
  boardingPoints: string[];
  droppingPoints: string[];
  amenities: string[];
  isAC: boolean;
  isSleeper: boolean;
}

export interface Seat {
  id: string; // e.g. "12A", "L15", "SL-42"
  row?: number;
  col?: string;
  type: 'window' | 'aisle' | 'middle' | 'sleeper-lower' | 'sleeper-upper' | 'seater' | 'berth';
  price: number; // 0 for standard free seat
  isBooked: boolean;
  isLadies?: boolean;
  deck?: 'lower' | 'upper';
  category?: 'Extra Legroom' | 'Standard' | 'Preferred';
}

export interface Passenger {
  id: string;
  title: 'Mr' | 'Mrs' | 'Ms';
  firstName: string;
  lastName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  seatNumber?: string;
  mealPreference?: string;
  berthPreference?: string;
}

export interface Booking {
  id: string;
  pnr: string;
  transportType: TransportType;
  item: Flight | Train | Bus;
  selectedClass?: string;
  fromCity: string;
  toCity: string;
  travelDate: string;
  returnDate?: string;
  passengers: Passenger[];
  contactEmail?: string;
  contactPhone?: string;
  totalAmount: number;
  discountApplied: number;
  bookingDate: string;
  createdAt?: string;
  status: 'CONFIRMED' | 'CANCELLED' | 'IN_PROCESS';
  paymentMethod: string;
  selectedSeats: string[];
}

export interface Coupon {
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minAmount: number;
  applicableType: TransportType | 'all';
}

export interface SearchFilters {
  priceRange: [number, number];
  departureTimeSlots: string[]; // 'earlyMorning', 'morning', 'afternoon', 'evening', 'night'
  airlinesOrOperators: string[];
  stops?: number[];
  busTypes?: string[];
  trainClasses?: string[];
  sortBy: 'price_low' | 'price_high' | 'duration' | 'departure';
}
