import type { FlightLeg } from '@/types/trip'

export const FLIGHTS: FlightLeg[] = [
  {
    id: 'outbound-tr518',
    direction: 'outbound',
    airline: 'Scoot',
    flightNumber: 'TR518',
    dateLabel: 'Tue, Dec 22',
    isoDate: '2026-12-22',
    fromCode: 'SIN',
    fromCity: 'Singapore',
    fromTime: '3:00 PM',
    fromTz: 'SGT (UTC+8)',
    toCode: 'DAD',
    toCity: 'Da Nang',
    toTime: '4:50 PM',
    toTz: 'ICT (UTC+7)',
    duration: '2h 50m',
    notes:
      'Vietnam is 1 hour behind Singapore. Touching down just before twilight—ideal for hotel check-in and a relaxed Han River or My Khe dinner.',
  },
  {
    id: 'return-tr519',
    direction: 'return',
    airline: 'Scoot',
    flightNumber: 'TR519',
    dateLabel: 'Sat, Dec 26',
    isoDate: '2026-12-26',
    fromCode: 'DAD',
    fromCity: 'Da Nang',
    fromTime: '5:55 PM',
    fromTz: 'ICT (UTC+7)',
    toCode: 'SIN',
    toCity: 'Singapore',
    toTime: '9:50 PM',
    toTz: 'SGT (UTC+8)',
    duration: '2h 55m',
    notes:
      'Comfortable late-afternoon departure leaves time for a morning coffee walk, Han Market shopping, and lunch before heading to DAD around 3:30 PM.',
  },
]
