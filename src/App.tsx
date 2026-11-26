import { useState, useEffect } from 'react';
import { 
  Sparkles, ArrowRight, RefreshCw, X, Database
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { SearchForm } from './components/SearchForm';
import { FlightSearchResults } from './components/FlightSearchResults';
import { TrainSearchResults } from './components/TrainSearchResults';
import { BusSearchResults } from './components/BusSearchResults';
import { FlightSeatMap } from './components/SeatSelector/FlightSeatMap';
import { BusSeatMap } from './components/SeatSelector/BusSeatMap';
import { TrainBerthSelector } from './components/SeatSelector/TrainBerthSelector';
import { PassengerDetailsModal } from './components/PassengerDetailsModal';
import { PaymentModal } from './components/PaymentModal';
import { TicketModal } from './components/TicketModal';
import { MyBookings } from './components/MyBookings';
import { PNRTracker } from './components/PNRTracker';
import { PromosSection } from './components/PromosSection';
import { Footer } from './components/Footer';

import { CITIES } from './data/mockCities';
import { MOCK_FLIGHTS } from './data/mockFlights';
import { MOCK_TRAINS } from './data/mockTrains';
import { MOCK_BUSES } from './data/mockBuses';

import { 
  saveBookingToFirebase,
  subscribeToBookings,
  updateBookingStatusInFirebase,
  deleteBookingFromFirebase,
  testDatabaseConnection,
  type DbConnectionStatus,
} from './firebase';

import { 
  TransportType, TripType, City, Flight, Train as TrainType, 
  Bus as BusType, Booking, Passenger 
} from './types';

export function App() {
  // Core Search State
  const [activeTab, setActiveTab] = useState<TransportType>('flight');
  const [fromCity, setFromCity] = useState<City>(CITIES[0]); // Mumbai
  const [toCity, setToCity] = useState<City>(CITIES[1]); // Delhi
  const [departDate, setDepartDate] = useState<string>('2026-10-12');
  const [returnDate, setReturnDate] = useState<string>('2026-10-18');
  const [tripType, setTripType] = useState<TripType>('oneWay');
  const [passengerCount, setPassengerCount] = useState<number>(1);
  const [cabinClass, setCabinClass] = useState<string>('Economy');
  const [selectedSpecialFare, setSelectedSpecialFare] = useState<string>('regular');
  
  // Results view trigger
  const [hasSearched, setHasSearched] = useState<boolean>(true);

  // Booking Flow Selection States
  const [selectedItem, setSelectedItem] = useState<Flight | TrainType | BusType | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedBerth, setSelectedBerth] = useState<string>('LB');
  const [selectedTrainClassCode, setSelectedTrainClassCode] = useState<string>('3A');
  const [selectedItemPrice, setSelectedItemPrice] = useState<number>(0);

  // Modals visibility
  const [isSeatModalOpen, setIsSeatModalOpen] = useState<boolean>(false);
  const [isPassengerModalOpen, setIsPassengerModalOpen] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState<boolean>(false);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState<boolean>(false);
  const [isPNRTrackerOpen, setIsPNRTrackerOpen] = useState<boolean>(false);

  // Temporary Passenger Data during checkout
  const [tempPassengers, setTempPassengers] = useState<Passenger[]>([]);
  const [contactInfo, setContactInfo] = useState<{ email: string; phone: string }>({ email: '', phone: '' });

  // Confirmed Bookings list synced with Firebase Firestore
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTicket, setActiveTicket] = useState<Booking | null>(null);
  const [dbStatus, setDbStatus] = useState<DbConnectionStatus>('connecting');
  const [dbError, setDbError] = useState<string | null>(null);

  // Sync real-time with Firebase Firestore Database on mount
  useEffect(() => {
    let active = true;

    testDatabaseConnection().then((result) => {
      if (!active) return;
      if (result.connected) {
        setDbStatus('connected');
        setDbError(null);
      } else {
        setDbStatus('error');
        setDbError(result.error || 'Unable to reach Cloud Firestore');
      }
    });

    const unsubscribe = subscribeToBookings(
      (firestoreBookings) => {
        if (!active) return;
        setBookings(firestoreBookings);
        setDbStatus('connected');
        setDbError(null);
      },
      (error) => {
        if (!active) return;
        setDbStatus('error');
        setDbError(error.message);
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Handlers for selection
  const handleSelectFlight = (flight: Flight) => {
    setSelectedItem(flight);
    setSelectedItemPrice(flight.price);
    setSelectedSeats(['3A']);
    setIsSeatModalOpen(true);
  };

  const handleSelectTrainClass = (train: TrainType, classCode: string, price: number) => {
    setSelectedItem(train);
    setSelectedTrainClassCode(classCode);
    setSelectedItemPrice(price);
    setSelectedSeats(['LB-42']);
    setIsSeatModalOpen(true);
  };

  const handleSelectBus = (bus: BusType) => {
    setSelectedItem(bus);
    setSelectedItemPrice(bus.price);
    setSelectedSeats(['L1']);
    setIsSeatModalOpen(true);
  };

  const handleToggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      if (selectedSeats.length > 1) {
        setSelectedSeats(selectedSeats.filter(s => s !== seatId));
      }
    } else {
      if (selectedSeats.length < passengerCount) {
        setSelectedSeats([...selectedSeats, seatId]);
      } else {
        setSelectedSeats([...selectedSeats.slice(1), seatId]);
      }
    }
  };

  const handleProceedFromSeatsToPassengers = () => {
    setIsSeatModalOpen(false);
    setIsPassengerModalOpen(true);
  };

  const handleSubmitPassengers = (passengers: Passenger[], email: string, phone: string) => {
    setTempPassengers(passengers);
    setContactInfo({ email, phone });
    setIsPassengerModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = async (finalAmount: number, discountAmount: number, paymentMethod: string) => {
    setIsPaymentModalOpen(false);

    const generatedPnr = `MMT-${Math.floor(100000 + Math.random() * 900000)}`;
    const nowIso = new Date().toISOString();

    const bookingPayload: Omit<Booking, 'id'> = {
      pnr: generatedPnr,
      transportType: activeTab,
      item: selectedItem!,
      selectedClass: activeTab === 'flight' ? cabinClass : activeTab === 'train' ? selectedTrainClassCode : undefined,
      fromCity: `${fromCity.name} (${fromCity.code})`,
      toCity: `${toCity.name} (${toCity.code})`,
      travelDate: departDate,
      returnDate: tripType === 'roundTrip' ? returnDate : undefined,
      passengers: tempPassengers,
      contactEmail: contactInfo.email,
      contactPhone: contactInfo.phone,
      totalAmount: finalAmount,
      discountApplied: discountAmount,
      bookingDate: nowIso.split('T')[0],
      createdAt: nowIso,
      status: 'CONFIRMED',
      paymentMethod,
      selectedSeats: activeTab === 'train' ? [`${selectedBerth} Preference`] : selectedSeats
    };

    // Save to Firebase Firestore Database and capture the generated document ID
    let savedBooking: Booking;
    try {
      const firestoreDocId = await saveBookingToFirebase(bookingPayload);
      savedBooking = { ...bookingPayload, id: firestoreDocId };
      setDbStatus('connected');
      setDbError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save booking to Firestore';
      console.warn('Saving to local state fallback:', err);
      setDbStatus('error');
      setDbError(message);
      savedBooking = { ...bookingPayload, id: `local-${Date.now()}` };
    }

    setBookings((prev) => {
      if (prev.some((b) => b.id === savedBooking.id || b.pnr === savedBooking.pnr)) {
        return prev;
      }
      return [savedBooking, ...prev];
    });
    setActiveTicket(savedBooking);
    setIsTicketModalOpen(true);
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!bookingId.startsWith('local-')) {
      try {
        await updateBookingStatusInFirebase(bookingId, 'CANCELLED');
        setDbStatus('connected');
        setDbError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update booking in Firestore';
        console.warn('Cancelling local fallback:', err);
        setDbStatus('error');
        setDbError(message);
      }
    }
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'CANCELLED' } : b)));
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!bookingId.startsWith('local-')) {
      try {
        await deleteBookingFromFirebase(bookingId);
      } catch (err) {
        console.warn('Deleting booking local fallback:', err);
      }
    }
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setHasSearched(true);
        }}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        onOpenPNRTracker={() => setIsPNRTrackerOpen(true)}
        bookingCount={bookings.filter((b) => b.status !== 'CANCELLED').length}
        dbStatus={dbStatus}
        dbError={dbError}
      />

      {/* Hero Background Banner */}
      <div className="relative pt-10 pb-20 overflow-hidden bg-gradient-to-b from-blue-950/40 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-extrabold shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>MakeMyTrip Inspired Travel Suite</span>
            </div>

            {/* Firebase Database Connection Status Badge */}
            <div
              title={dbError || 'Cloud Firestore connected'}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${
                dbStatus === 'connected'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : dbStatus === 'connecting'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                  : 'bg-red-500/10 border-red-500/30 text-red-300'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>
                Firestore:{' '}
                <strong>
                  ticketing-application-4e9d1 (
                  {dbStatus === 'connected'
                    ? 'Connected'
                    : dbStatus === 'connecting'
                    ? 'Connecting...'
                    : 'Offline / Check Rules'}
                  )
                </strong>
              </span>
              {dbStatus === 'error' && (
                <button
                  type="button"
                  onClick={() => {
                    setDbStatus('connecting');
                    testDatabaseConnection().then((res) => {
                      setDbStatus(res.connected ? 'connected' : 'error');
                      setDbError(res.connected ? null : res.error || 'Unable to reach Cloud Firestore');
                    });
                  }}
                  className="ml-1 p-0.5 rounded hover:bg-white/10"
                  title="Retry Firestore connection"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Book <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">Flights, Trains & Buses</span> Seamlessly
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto font-medium">
            Connected live to Firebase Firestore Cloud DB with real-time ticket sync, IRCTC Vande Bharat options, flight seat maps & instant discount coupons.
          </p>
        </div>
      </div>

      {/* Main Search Widget Component */}
      <SearchForm
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        fromCity={fromCity}
        setFromCity={setFromCity}
        toCity={toCity}
        setToCity={setToCity}
        departDate={departDate}
        setDepartDate={setDepartDate}
        returnDate={returnDate}
        setReturnDate={setReturnDate}
        tripType={tripType}
        setTripType={setTripType}
        passengerCount={passengerCount}
        setPassengerCount={setPassengerCount}
        cabinClass={cabinClass}
        setCabinClass={setCabinClass}
        selectedSpecialFare={selectedSpecialFare}
        setSelectedSpecialFare={setSelectedSpecialFare}
        onSearch={() => setHasSearched(true)}
      />

      {/* Offers & Discount Banners Section */}
      <PromosSection />

      {/* Search Results Area */}
      {hasSearched && (
        <div className="animate-fadeIn">
          {activeTab === 'flight' && (
            <FlightSearchResults
              flights={MOCK_FLIGHTS}
              fromCity={fromCity}
              toCity={toCity}
              departDate={departDate}
              onSelectFlight={handleSelectFlight}
            />
          )}

          {activeTab === 'train' && (
            <TrainSearchResults
              trains={MOCK_TRAINS}
              fromCity={fromCity}
              toCity={toCity}
              departDate={departDate}
              onSelectTrainClass={handleSelectTrainClass}
            />
          )}

          {activeTab === 'bus' && (
            <BusSearchResults
              buses={MOCK_BUSES}
              fromCity={fromCity}
              toCity={toCity}
              departDate={departDate}
              onSelectBus={handleSelectBus}
            />
          )}
        </div>
      )}

      {/* SEAT SELECTION DRAWER / MODAL */}
      {isSeatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-lg overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Step 1 of 3: Select Seats
              </span>
              <button
                onClick={() => setIsSeatModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeTab === 'flight' && (
              <FlightSeatMap
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
                maxSeats={passengerCount}
              />
            )}

            {activeTab === 'bus' && (
              <BusSeatMap
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
                maxSeats={passengerCount}
              />
            )}

            {activeTab === 'train' && (
              <TrainBerthSelector
                selectedBerth={selectedBerth}
                onSelectBerth={setSelectedBerth}
                selectedCoachClass={selectedTrainClassCode}
              />
            )}

            <div className="mt-4 flex justify-end">
              <button
                onClick={handleProceedFromSeatsToPassengers}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-xs rounded-2xl shadow-xl shadow-cyan-500/20 hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>CONFIRM SEATS & ENTER TRAVELLER DETAILS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PASSENGER DETAILS MODAL */}
      <PassengerDetailsModal
        isOpen={isPassengerModalOpen}
        onClose={() => setIsPassengerModalOpen(false)}
        passengerCount={passengerCount}
        selectedSeats={selectedSeats}
        transportType={activeTab}
        onSubmitPassengers={handleSubmitPassengers}
      />

      {/* PAYMENT MODAL */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        basePrice={selectedItemPrice}
        passengerCount={passengerCount}
        itemTitle={
          selectedItem
            ? 'airlineName' in selectedItem
              ? selectedItem.airlineName
              : 'trainName' in selectedItem
              ? selectedItem.trainName
              : selectedItem.operatorName
            : 'Selected Service'
        }
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* BOARDING PASS / DIGITAL TICKET MODAL */}
      <TicketModal
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
        booking={activeTicket}
      />

      {/* MY BOOKINGS MODAL */}
      <MyBookings
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
        onViewTicket={(booking) => {
          setActiveTicket(booking);
          setIsTicketModalOpen(true);
        }}
        onCancelBooking={handleCancelBooking}
        onDeleteBooking={handleDeleteBooking}
      />

      {/* PNR TRACKER MODAL */}
      <PNRTracker
        isOpen={isPNRTrackerOpen}
        onClose={() => setIsPNRTrackerOpen(false)}
        bookings={bookings}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
