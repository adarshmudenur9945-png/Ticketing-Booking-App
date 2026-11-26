import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, logEvent, type Analytics } from 'firebase/analytics';
import {
  initializeFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  onSnapshot,
} from 'firebase/firestore';
import { getAuth, signInAnonymously } from 'firebase/auth';
import { Booking } from './types';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDNq9GTMp0kQjRtVlzhtSYULwAgtzS_-0I",
  authDomain: "ticketing-application-4e9d1.firebaseapp.com",
  projectId: "ticketing-application-4e9d1",
  storageBucket: "ticketing-application-4e9d1.firebasestorage.app",
  messagingSenderId: "967854581990",
  appId: "1:967854581990:web:d4bbea52f569df6ab1f327",
  measurementId: "G-HRV1ZJQRGZ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  ignoreUndefinedProperties: true,
});
export const auth = getAuth(app);

// Initialize Analytics conditionally (supported in browser window)
export let analytics: Analytics | null = null;
const analyticsReady =
  typeof window !== 'undefined'
    ? isSupported()
        .then((supported) => {
          if (supported) {
            analytics = getAnalytics(app);
          }
          return analytics;
        })
        .catch(() => null)
    : Promise.resolve(null);

export const trackFirebaseEvent = async (
  eventName: string,
  params?: Record<string, string | number | boolean>
): Promise<void> => {
  const instance = analytics ?? (await analyticsReady);
  if (instance) {
    logEvent(instance, eventName, params);
  }
};

// Auto-authenticate anonymously if user is not signed in
export const authReady = signInAnonymously(auth).catch((err) => {
  console.warn('Firebase Anonymous Auth note:', err);
  return null;
});

export type DbConnectionStatus = 'connecting' | 'connected' | 'error';

export const BOOKINGS_COLLECTION = 'bookings';

const stripUndefined = <T>(value: T): T => {
  if (Array.isArray(value)) {
    return value.map(stripUndefined) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (val !== undefined) {
        cleaned[key] = stripUndefined(val);
      }
    }
    return cleaned as T;
  }
  return value;
};

// Save new booking to Cloud Firestore and return the generated document ID
export const saveBookingToFirebase = async (
  booking: Omit<Booking, 'id'> | Booking
): Promise<string> => {
  await authReady;
  const { id: _localId, ...bookingWithoutId } = booking as Booking;
  const payload = stripUndefined({
    ...bookingWithoutId,
    createdAt: booking.createdAt || new Date().toISOString(),
  });

  const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), payload);
  await trackFirebaseEvent('booking_confirmed', {
    transport_type: booking.transportType,
    value: booking.totalAmount,
    currency: 'INR',
  });
  return docRef.id;
};

// Listen to real-time updates for bookings
export const subscribeToBookings = (
  onUpdate: (bookings: Booking[]) => void,
  onError?: (error: Error) => void
) => {
  const colRef = collection(db, BOOKINGS_COLLECTION);
  return onSnapshot(
    colRef,
    (snapshot) => {
      const fetchedBookings: Booking[] = snapshot.docs.map((docSnap) => ({
        ...(docSnap.data() as Omit<Booking, 'id'>),
        id: docSnap.id,
      }));

      // Sort in memory by createdAt / bookingDate descending
      fetchedBookings.sort((a, b) => {
        const timeA = a.createdAt || a.bookingDate || '';
        const timeB = b.createdAt || b.bookingDate || '';
        return new Date(timeB).getTime() - new Date(timeA).getTime();
      });

      onUpdate(fetchedBookings);
    },
    (error) => {
      console.warn('Firestore snapshot listener error:', error);
      onError?.(error);
    }
  );
};

// Look up a booking by PNR in Cloud Firestore
export const getBookingByPnrFromFirebase = async (
  pnr: string
): Promise<Booking | null> => {
  await authReady;
  const normalizedPnr = pnr.trim().toUpperCase();
  if (!normalizedPnr) return null;

  const q = query(
    collection(db, BOOKINGS_COLLECTION),
    where('pnr', '==', normalizedPnr),
    limit(1)
  );
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  const docSnap = snapshot.docs[0];
  return {
    ...(docSnap.data() as Omit<Booking, 'id'>),
    id: docSnap.id,
  };
};

// Update booking status (e.g. Cancelled) in Firestore
export const updateBookingStatusInFirebase = async (
  bookingId: string,
  status: 'CONFIRMED' | 'CANCELLED'
): Promise<void> => {
  await authReady;
  const bookingRef = doc(db, BOOKINGS_COLLECTION, bookingId);
  await updateDoc(bookingRef, { status });
};

// Delete a booking document from Firestore
export const deleteBookingFromFirebase = async (bookingId: string): Promise<void> => {
  await authReady;
  const bookingRef = doc(db, BOOKINGS_COLLECTION, bookingId);
  await deleteDoc(bookingRef);
};

// Test Firestore Database connection
export const testDatabaseConnection = async (): Promise<{
  connected: boolean;
  count?: number;
  error?: string;
}> => {
  try {
    await authReady;
    const querySnapshot = await getDocs(query(collection(db, BOOKINGS_COLLECTION), limit(1)));
    return { connected: true, count: querySnapshot.size };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to connect to Cloud Firestore';
    console.warn('Database connection check failed:', err);
    return { connected: false, error: message };
  }
};
