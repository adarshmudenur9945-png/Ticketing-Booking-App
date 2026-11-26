import { Train } from '../types';

export const MOCK_TRAINS: Train[] = [
  {
    id: 'tr-20901',
    trainName: 'Vande Bharat Express',
    trainNumber: '20901',
    from: 'Mumbai',
    fromCode: 'MMCT',
    to: 'Ahmedabad',
    toCode: 'ADI',
    departureTime: '06:00 AM',
    arrivalTime: '11:25 AM',
    duration: '5h 25m',
    runsOn: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    classes: [
      { code: '3E', name: 'Executive Chair Car (EC)', price: 2455, status: 'AVAILABLE', statusCount: 18 },
      { code: '3A', name: 'AC Chair Car (CC)', price: 1385, status: 'AVAILABLE', statusCount: 42 }
    ],
    distanceKm: 492,
    pantryAvailable: true,
    rating: 4.9
  },
  {
    id: 'tr-12951',
    trainName: 'Mumbai Rajdhani Express',
    trainNumber: '12951',
    from: 'Mumbai',
    fromCode: 'MMCT',
    to: 'New Delhi',
    toCode: 'NDLS',
    departureTime: '05:00 PM',
    arrivalTime: '08:32 AM',
    duration: '15h 32m',
    runsOn: ['Daily'],
    classes: [
      { code: '1A', name: 'AC 1st Class (1A)', price: 4750, status: 'AVAILABLE', statusCount: 6 },
      { code: '2A', name: 'AC 2-Tier (2A)', price: 2980, status: 'AVAILABLE', statusCount: 14 },
      { code: '3A', name: 'AC 3-Tier (3A)', price: 2150, status: 'RAC', statusCount: 8 }
    ],
    distanceKm: 1386,
    pantryAvailable: true,
    rating: 4.8
  },
  {
    id: 'tr-12267',
    trainName: 'Mumbai Central - Ahmedabad Duronto Express',
    trainNumber: '12267',
    from: 'Mumbai',
    fromCode: 'MMCT',
    to: 'Ahmedabad',
    toCode: 'ADI',
    departureTime: '11:25 PM',
    arrivalTime: '05:55 AM',
    duration: '6h 30m',
    runsOn: ['Daily'],
    classes: [
      { code: '1A', name: 'AC 1st Class (1A)', price: 2200, status: 'AVAILABLE', statusCount: 4 },
      { code: '2A', name: 'AC 2-Tier (2A)', price: 1450, status: 'AVAILABLE', statusCount: 22 },
      { code: '3A', name: 'AC 3-Tier (3A)', price: 1050, status: 'AVAILABLE', statusCount: 65 },
      { code: 'SL', name: 'Sleeper (SL)', price: 380, status: 'WL', statusCount: 12 }
    ],
    distanceKm: 493,
    pantryAvailable: false,
    rating: 4.5
  },
  {
    id: 'tr-12009',
    trainName: 'Mumbai Central - Ahmedabad Shatabdi Express',
    trainNumber: '12009',
    from: 'Mumbai',
    fromCode: 'MMCT',
    to: 'Ahmedabad',
    toCode: 'ADI',
    departureTime: '06:20 AM',
    arrivalTime: '12:40 PM',
    duration: '6h 20m',
    runsOn: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    classes: [
      { code: '3E', name: 'Executive Class (EC)', price: 2100, status: 'AVAILABLE', statusCount: 10 },
      { code: '3A', name: 'AC Chair Car (CC)', price: 1120, status: 'AVAILABLE', statusCount: 38 }
    ],
    distanceKm: 493,
    pantryAvailable: true,
    rating: 4.7
  },
  {
    id: 'tr-22691',
    trainName: 'Bengaluru Rajdhani Express',
    trainNumber: '22691',
    from: 'Bengaluru',
    fromCode: 'SBC',
    to: 'New Delhi',
    toCode: 'NDLS',
    departureTime: '08:00 PM',
    arrivalTime: '05:30 AM',
    duration: '33h 30m',
    runsOn: ['Daily'],
    classes: [
      { code: '1A', name: 'AC 1st Class (1A)', price: 5890, status: 'AVAILABLE', statusCount: 2 },
      { code: '2A', name: 'AC 2-Tier (2A)', price: 3650, status: 'AVAILABLE', statusCount: 19 },
      { code: '3A', name: 'AC 3-Tier (3A)', price: 2590, status: 'AVAILABLE', statusCount: 45 }
    ],
    distanceKm: 2365,
    pantryAvailable: true,
    rating: 4.6
  }
];
