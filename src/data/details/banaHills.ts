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
  inside: [
    { name: 'Cable car: Hội An 1 Station to Marseille Station', time: '9:45 AM', duration: '25 min', fee: 'Included in ticket', hours: '8:00 AM to 10:00 PM', detail: 'Scan your ticket at the base and board the car for the mid-mountain Golden Bridge level. Ask staff which line is running.', story: 'The cable car system holds several Guinness World Records. The ride crosses primary forest and waterfalls.' },
    { name: 'Golden Bridge (Cầu Vàng)', time: '10:10 AM', duration: '40 min', fee: 'Included', hours: 'Park hours', detail: 'Cross the bridge first, before the gardens fill up. Walk both sides for the best view of the hands.', story: 'Opened June 2018. 150 m long, held by two giant stone hands at about 1,414 m.' },
    { name: 'Le Jardin d\u2019Amour gardens', time: '10:50 AM', duration: '30 min', fee: 'Included', hours: 'Park hours', detail: 'Nine themed gardens on the lower plateau with temperate flowers and sculptures.', story: 'Each of the nine gardens has its own theme, and the flowers bloom year-round in the cool air.' },
    { name: 'Debay Wine Cellar (optional)', time: '11:20 AM', duration: '20 min', fee: '100,000, separate ticket', hours: 'Park hours (confirm at counter)', detail: 'A cool tunnel cut into the mountain, with a glass of wine as part of the visit.', story: 'The French dug the cellar in 1923. It is named after the officer who found the mountain.' },
    { name: 'Linh Ứng Pagoda and the 27 m Buddha', time: '11:40 AM', duration: '40 min', fee: 'Included', hours: 'Park hours', detail: 'A short climb to the pagoda and the seated Shakyamuni statue in the clouds. Cover shoulders and knees.', story: 'This Buddha is 27 m tall. It is not the 67 m Lady Buddha on the Sơn Trà peninsula, which is a different temple.' },
    { name: 'Cable car: Bordeaux Station to Louvre Station', time: '12:20 PM', duration: '10 min', fee: 'Included', hours: 'Park hours', detail: 'Walk to Bordeaux Station near the bridge and ride up to the summit level.', story: 'This links the two levels of the park: the bridge level and the French Village level at the summit.' },
    { name: 'Lunch at Bharata, next to Louvre Station', time: '12:30 PM', duration: '60 min', fee: 'Buffet about 380,000 each, or in the 1,300,000 combo', hours: 'About 10:30 AM to 2:45 PM', detail: 'Indian and halal buffet on the 4th floor of the Arapang Building. Eat before 2:00 PM so you are not racing the closing time.', story: 'Bharata is the only restaurant in the park that specialises in Indian food. It is the Indian word for India.', diningId: 'dec24-lunch' },
    { name: 'Moon Castle (Lunar Castle) by lava train', time: '1:30 PM', duration: '45 min', fee: 'Included', hours: 'Park hours; train may not run daily', detail: 'Take the train from Mystery Well Station into the Moon Kingdom zone with light-art rooms.', story: 'A newer zone built for indoor, fantasy-style attractions.' },
    { name: 'French Village and Saint Denis Church', time: '2:20 PM', duration: '60 min', fee: 'Included', hours: 'Park hours', detail: 'Square du Dôme, Saint Denis Church, Helios Waterfall and the medieval fair streets.', story: 'A modern themed replica of a French hill town, with a Gothic-style church as its centrepiece.' },
    { name: 'Fantasy Park', time: '3:20 PM', duration: '75 min', fee: 'Included; slide 70,000 optional', hours: 'Park hours', detail: 'Indoor games and rides. The alpine slide and climbing game cost extra.', story: 'Mainly for families and teenagers. Skip it if you would rather sit in a cafe.' },
    { name: 'King Peak (Chúa Mountain summit, optional)', time: '4:30 PM', duration: '30 min', fee: 'Included', hours: 'Park hours; weather permitting', detail: 'The highest point at 1,487 m, with temples and a teahouse. Only go if it is clear and your legs are fine.', story: 'The summit area has temples and a rain-sheltering teahouse, and it is quieter than the village below.' },
    { name: 'Ride down from L\u2019Indochine or Taiga Station', time: '5:00 PM', duration: '30 min', fee: 'Included', hours: 'Until about 10:00 PM', detail: 'Check at the station which line is running. Allow for queues, then meet your driver at the base.', story: 'Leaving by 5:00 PM gets you back to the hotel for an evening dinner.' },
  ],
}
