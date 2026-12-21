import { BANA_GUIDE } from '@/data/parks/banaGuide'
import type { PlaceDetails } from '@/types/trip'

export const BANA_DETAILS: PlaceDetails = {
  hours: {
    text: 'Daily 8:00 AM to 10:00 PM. Individual cable-car lines, shows and rides can run shorter hours, and wind or fog can pause a line. Ask at the information counter for the last descent.',
    open: '08:00',
    close: '22:00',
  },
  fees: [
    { label: 'Standard ticket (round-trip cable car, Golden Bridge, gardens, French Village, Fantasy Park)', vnd: 1000000, note: 'Adult price for visitors from outside Da Nang. In 2026 one ticket is valid for 3 consecutive days: ask the retail ticket office to upgrade and register your face ID before the first entry.', kids: { rule: 'height', vnd: 800000, note: 'Priced by height, not age. Under 1 m is free, 1 m to 1.4 m pays 800,000 VND. A 4-year-old is often about 100 cm, so staff measure her at the gate (in shoes).' } },
    { label: 'Upgrade to ticket + lunch buffet', vnd: 300000, optional: true, note: 'The combo ticket is 1,300,000 in total.', kids: { rule: 'height', vnd: 250000, note: 'Child combos are about 1,000,000 to 1,150,000 VND in total. Free under 1 m.' } },
    { label: 'Debay Wine Cellar', vnd: 100000, optional: true },
    { label: 'Light Museum', vnd: 150000, optional: true },
    { label: 'Speed slide (toboggan)', vnd: 70000, optional: true },
    { label: 'Climbing game', vnd: 100000, optional: true },
    { label: 'Wow Pass (priority lanes)', vnd: 300000, optional: true },
  ],
  checked: 'Sun World Ba Na Hills official 2026 price list (24 Jul 2026); checked December 2026.',
  bestTimeToVisit:
    'Be on the first cable cars if you can. Crowds build after 10:00 AM and the mountain is often clearer in the morning. December is cool and misty at 1,487 m, so bring a light jacket.',
  suggestedDuration: '7 to 9 hours door to door',
  tips: [
    'Dec 24 is Christmas Eve, so expect heavy crowds. Buying the ticket online before you leave saves a queue.',
    'The ticket includes a coupon at entry for either 2 small beers, a snack or a French pastry.',
    'Mountain weather differs sharply from the beach. Check the forecast the night before.',
    'Cover shoulders and knees for Linh Ứng Pagoda.',
  ],
  history: [
    'Núi Chúa (Mount Chúa) rises to 1,487 m west of Da Nang. In November 1901 a French expedition led by Captain Debay, acting for Governor-General Paul Doumer, found a cool, misty plateau compared to Đà Lạt. A road reached it in 1919, and the French built a hill station of nearly 240 villas and guesthouses where Indochina\u2019s officials escaped the coastal summer.',
    'War ruined almost everything the French had built, and the mountain returned to forest. A 1997 revival plan drew only tens of thousands of visitors a year, because the only way up was a 15 km road of hairpin bends. In 2007 Sun Group began rebuilding the resort and on 25 March 2009 opened the first cable car line.',
    'The Golden Bridge opened in June 2018. It is 150 m long, sits at about 1,414 m, and is held by two giant stone hands that were sculpted to look weathered. They look ancient, but they are only a few years old. Be aware too that the French Village is a modern themed replica, not a preserved colonial town. Go for the views, the gardens and the spectacle.',
  ].join('\n\n'),
  deepDive: BANA_GUIDE,
  inside: [
    { name: 'Arrive, tickets and the walk to Hoi An Station', time: '9:45 AM', duration: '45 min', fee: 'Ticket (child 800,000 or free under 1 m)', hours: 'Opens 8:00 AM', detail: 'Cars stop at parking lot 2 or 3 after 8 AM, then the free shuttle takes you to the Công Thành gate. Tickets, bag check, then escalator or lift up and about 500 m to Hoi An Station.', story: 'In the morning the walk takes 20 to 30 minutes with the queue. Rain: use the covered corridor. See the deep dive map for the exact route.' },
    { name: 'Cable car: Hoi An 1 to Marseille', time: '10:35 AM', duration: '20 min', fee: 'Included in ticket', hours: 'Check today\u2019s schedule', detail: 'The quickest line to the Golden Bridge, 12 people per cabin. A ramp and escalator lead off at Marseille Station.', story: 'The line opened in March 2022 and is about 5.3 km long. If it is closed, take Suoi Mo to Ba Na or ride Toc Tien to the summit first.' },
    { name: 'FIRST: Golden Bridge (Cầu Vàng)', time: '10:55 AM', duration: '40 min', fee: 'Included', hours: 'Park hours', detail: 'Cross the 150 m walkway and look back at the stone hands. Flat and stroller friendly. Hold your daughter\u2019s hand at the railings.', story: 'Opened June 2018 at about 1,414 m, held by two giant stone hands sculpted to look weathered.' },
    { name: 'SECOND: Le Jardin d\u2019Amour gardens', time: '11:40 AM', duration: '35 min', fee: 'Included', hours: 'Park hours', detail: 'Nine themed gardens a few minutes from the bridge. The slopes down are steep. Use the small funicular if it runs.', story: 'A planted garden of fountains, sculptures and flowers on the lower plateau, designed in a French style.' },
    { name: 'Linh Ứng Pagoda and the 27 m Buddha (optional)', time: 'Skip today', duration: '40 min', fee: 'Included', hours: 'Park hours', detail: 'Stairs only, no lift. Skip it with your mother and daughter unless she feels strong.', story: 'The 27 m Shakyamuni statue is not the 67 m Lady Buddha at Sơn Trà. Cover shoulders and knees.' },
    { name: 'Cable car up: Bordeaux to Louvre', time: '12:20 PM', duration: '15 min', fee: 'Included', hours: 'Park hours', detail: 'Ramps and an escalator near Starbucks, then a 5-minute ride to the summit.', story: 'It joins the mid-mountain Golden Bridge level with the summit French Village level.' },
    { name: 'Lunch at Bharata, next to Louvre Station', time: '12:45 PM', duration: '60 min', fee: 'Buffet about 380,000 each, or in the 1,300,000 combo', hours: 'About 10:30 AM to 2:45 PM', detail: 'Indian and halal buffet on the 4th floor of the Arapang Building. Eat before 1:30 PM.', story: 'Bharata is the only restaurant in the park that specialises in Indian food. It is the Indian word for India.', diningId: 'dec24-lunch' },
    { name: 'Fantasy Park (indoor, rain plan)', time: '1:50 PM', duration: '90 min', fee: 'Included; extras optional', hours: 'About 8:30 AM to 7:00 PM', detail: 'Indoor rides and games under the village, a good shelter during the wet afternoon. Alpine Coaster needs 110 cm, so she cannot ride it.', story: 'More than 100 games and rides, cinemas and a wax museum, open rain or shine.' },
    { name: 'French Village stroll and photos', time: '3:25 PM', duration: '40 min', fee: 'Included', hours: 'Park hours', detail: 'Square du Dôme, Saint Denis Church and cafes. Flat but cobbled.', story: 'A modern themed replica of a French hill town, with a Gothic-style church as the centrepiece.' },
    { name: 'Ride down: L\u2019Indochine to Toc Tien', time: '4:15 PM', duration: '25 min', fee: 'Included', hours: 'Last main car about 5 PM; confirm', detail: 'Ask the information counter which line is running down. Take the shuttle to the car park and meet your driver.', story: 'The Toc Tien line is the record-length ride, so the way down is as scenic as the way up.' },
  ],
}
