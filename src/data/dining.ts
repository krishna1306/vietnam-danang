import type { DiningSlot, Restaurant } from '@/types/trip'

const HOTEL: [number, number] = [108.2772, 15.9807]

export const RESTAURANTS: Record<string, Restaurant> = {
  table88: {
    id: 'table88', name: 'Table 88', cuisine: 'Asian fusion and international, open kitchen', address: 'Inside the Sheraton Grand Danang', coords: HOTEL, inHotel: true,
    hours: 'Daily 6:30 to 10:30 AM, 12:00 to 2:00 PM, 4:00 to 10:30 PM', note: 'All-day dining with buffets and a la carte. Western mains, pasta, pizza and grilled seafood. Smart casual.',
  },
  grill: {
    id: 'grill', name: 'The Grill', cuisine: 'Steakhouse', address: 'Inside the Sheraton Grand Danang', coords: HOTEL, inHotel: true,
    hours: 'Tuesday to Sunday 5:00 to 10:30 PM, closed Monday', note: 'Premium steaks and an extensive wine list.',
  },
  laplage: {
    id: 'laplage', name: 'La Plage', cuisine: 'Mediterranean and seafood', address: 'Inside the Sheraton Grand Danang, beachfront', coords: HOTEL, inHotel: true,
    hours: 'Daily 11:00 AM to 10:30 PM', note: 'Seafood with an ocean view.',
  },
  mangalam: {
    id: 'mangalam', name: 'Mangalam Indian Restaurant', cuisine: 'Indian', address: '414 Lê Văn Hiến, Ngũ Hành Sơn', coords: [108.2593, 15.9985], approxPin: true,
    hours: 'Not published. Check Google Maps or call before going.', note: 'Between the Marble Mountains and Mỹ Khê, roughly 4 km from the Sheraton. 4.8 stars from only 23 Google reviews (Aug 2026), so a newer place.',
  },
  manvar: {
    id: 'manvar', name: 'The MANVAR (Hội An)', cuisine: 'Indian, with South Indian snacks', address: '44/1 Cao Hồng Lãnh, An Hội, Hội An', coords: [108.3233, 15.8756], approxPin: true,
    hours: 'Not published. Check Google Maps.', note: 'Just across the bridge from the old town. New, about 4.9 stars from roughly 70 reviews, no service charge. Not the same as Manvar Rasoi, which is in Da Nang at 37 Chế Lan Viên.',
  },
  spiceroute: {
    id: 'spiceroute', name: 'Spice Route', cuisine: 'Indian', address: '80 Phan Chu Trinh, Minh An, Hội An', coords: [108.3260, 15.8786],
    hours: 'Daily 11:00 AM to 11:00 PM', note: 'In the old town, on the main Phan Chu Trinh street. About 4.9 stars from roughly 490 reviews.',
  },
  rang: {
    id: 'rang', name: 'Rang', cuisine: 'Indian', address: '384 Võ Nguyên Giáp, Ngũ Hành Sơn', coords: [108.2480, 16.0430],
    hours: 'Lunch 11:30 AM to 3:00 PM, dinner 5:30 to 10:30 PM', note: 'MICHELIN Bib Gourmand, about 4.9 stars. About 6 km north of the Sheraton. Book ahead.',
  },
  indianaroma: {
    id: 'indianaroma', name: 'Indian Aroma', cuisine: 'North Indian', address: '69 Hoài Thanh, Ngũ Hành Sơn', coords: [108.2371, 16.0486],
    hours: 'About 11:30 AM to 11:30 PM. MICHELIN lists Wednesday until 9:30 PM.', note: 'MICHELIN Bib Gourmand. Dec 23 is a Wednesday, so be seated by about 8:30 PM.',
  },
  bharata: {
    id: 'bharata', name: 'Bharata (Bà Nà Hills)', cuisine: 'Indian and halal buffet', address: '4th floor, Arapang Building, next to Louvre Station', coords: [107.9883, 15.9958],
    hours: 'Daily about 10:30 AM to 2:45 PM (some sources say 3:00 or 3:30 PM)', note: 'Buffet is about 380,000 VND each (indicative), or included in the 1,300,000 VND ticket plus lunch combo. Eat before 2:00 PM.',
  },
  maazi: {
    id: 'maazi', name: 'MAAZI', cuisine: 'North and South Indian', address: '264 Trần Phú, Hải Châu', coords: [108.2232, 16.0622],
    hours: 'Daily 11:00 AM to midnight', note: 'About 4.8 stars from thousands of reviews. On Trần Phú, a short walk from the cathedral and Hàn Market.',
  },
  pizza4ps: {
    id: 'pizza4ps', name: 'Pizza 4P\u2019s Hoàng Văn Thụ', cuisine: 'Italian and Western, pizzas made with house cheese', address: '8 Hoàng Văn Thụ, Hải Châu', coords: [108.2228, 16.0627],
    hours: 'Mon to Fri 11:00 AM to 11:00 PM, Sat and Sun 10:00 AM to 11:00 PM (last order 10:30 PM)', note: 'About 500 m from the Dragon Bridge. Book ahead for dinner.',
  },
  waterfront: {
    id: 'waterfront', name: 'Waterfront', cuisine: 'Western and world cuisine, riverside bar', address: '150-152 Bạch Đằng, Hải Châu', coords: [108.2246, 16.0738], approxPin: true,
    hours: 'Daily about 9:30 AM to 11:00 PM', note: 'On the Han River bank. From about 350,000 VND each at dinner. Friday nights have live music, so book a table.',
  },
}

const slot = (s: DiningSlot): DiningSlot => s

export const DINING_SLOTS: DiningSlot[] = [
  slot({ id: 'dec22-dinner', dayId: 'arrival', meal: 'Dinner', status: 'options', area: 'At the hotel or near it', timeWindow: '7:30 PM to 9:00 PM', notes: 'First night after the 4:50 PM landing. Pick on the day.', options: ['table88', 'mangalam'] }),
  slot({ id: 'dec23-lunch', dayId: 'day1', meal: 'Lunch', status: 'options', area: 'Hội An old town', timeWindow: '1:00 PM to 2:15 PM', notes: 'After the Marble Mountains, about 30 minutes up the coast. Indian lunch in Hội An.', options: ['manvar', 'spiceroute'] }),
  slot({ id: 'dec23-dinner', dayId: 'day1', meal: 'Dinner', status: 'options', area: 'An Thượng and Mỹ An, Da Nang', timeWindow: '8:15 PM to 9:45 PM', notes: 'You drive back from Hội An (45 to 60 minutes), so these are on the way to the hotel. Both are open late.', options: ['rang', 'indianaroma'] }),
  slot({ id: 'dec24-lunch', dayId: 'day2', meal: 'Lunch', status: 'chosen', area: 'Inside Bà Nà (French Village)', timeWindow: '12:30 PM to 1:30 PM', notes: 'Chosen. It is next to Louvre Station, so you do not backtrack.', options: ['bharata'] }),
  slot({ id: 'dec24-dinner', dayId: 'day2', meal: 'Dinner', status: 'planned', area: 'At the hotel', timeWindow: '7:30 PM to 9:00 PM', notes: 'Table 88 is the plan. The Grill is the backup for a steak. It is Christmas Eve, so reserve a table.', options: ['table88', 'grill'] }),
  slot({ id: 'dec25-lunch', dayId: 'day3', meal: 'Lunch', status: 'open', area: 'Trần Phú, Hải Châu', timeWindow: '1:15 PM to 2:15 PM', notes: 'Still open. Two suggestions a few minutes from the cathedral and the Cham museum.', options: ['maazi', 'pizza4ps'] }),
  slot({ id: 'dec25-dinner', dayId: 'day3', meal: 'Dinner', status: 'open', area: 'Han River', timeWindow: '7:00 PM to 8:15 PM', notes: 'Still open. Eat before the 9:00 PM Dragon Bridge show. Friday is busy, so book.', options: ['waterfront', 'pizza4ps'] }),
  slot({ id: 'dec26-lunch', dayId: 'departure', meal: 'Lunch', status: 'options', area: 'At the hotel', timeWindow: '12:30 PM to 1:30 PM', notes: 'Eat at the hotel during your late checkout, then leave for the airport.', options: ['table88', 'laplage'] }),
]
