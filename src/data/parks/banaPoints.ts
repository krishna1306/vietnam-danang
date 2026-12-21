import type { ParkPoint } from '@/types/trip'

// Coordinates are [lng, lat] from OpenStreetMap (checked Dec 2026). `approx` marks points whose exact spot is not mapped.
export const BASE_POINTS: ParkPoint[] = [
  {
    id: 'parking', name: 'Car park and free shuttle', kind: 'gate', level: 'base', coords: [108.03626, 16.02585], approx: true,
    blurb: 'Cars arriving after 8:00 AM stop at Parking Lot 2 (about 200 m from the main entrance) or Lot 3 (about 600 m). A free air-conditioned shuttle runs every few minutes and takes 2 to 7 minutes. Before 8:00 AM cars use Lot 1 beside the entrance.',
    time: '10 min', effort: 'easy', rainy: 'covered', tips: ['Tell the driver "Sun World Ba Na Hills main entrance" and take the shuttle with a child and your mother.', 'Save the driver\u2019s number or pre-book the return. Few cars wait after 5 PM.'],
  },
  {
    id: 'entrance', name: 'Main entrance, ticket office and Công Thành gate', kind: 'gate', level: 'base', coords: [108.03089, 16.02552], approx: true,
    blurb: 'A big gate inspired by the Ngọ Môn gate of Huế. Tickets, bag security check, luggage lockers, toilets, wheelchairs and stroller help are around here. Inside the gate, an escalator or an elevator takes you up to the walkway to the cable car stations.',
    time: '15 to 20 min', effort: 'easy', rainy: 'covered',
    tips: ['Buy the ticket online beforehand to skip the counter queue. Children are measured at the gate (under 1 m free).', 'The Wow Pass (300,000 VND) gives a priority lane and a private elevator, which helps with a 4-year-old and a 55-year-old on a busy Christmas Eve.', 'Outside food and drinks are not allowed. Bags are checked.'],
  },
  {
    id: 'hoian1', name: 'Hoi An Station (Hoi An 1)', kind: 'station', level: 'base', coords: [108.03177, 16.02541],
    blurb: 'The nearest base station, about 500 m from the gate, and the quickest and easiest way to the Golden Bridge. Cabins take up to 12 people and the ride is 15 to 20 minutes.',
    time: '20 to 30 min to reach and board', effort: 'moderate', effortNote: 'A long flat walk with an escalator, no steep climbs. Queues in the morning.', rainy: 'covered',
    tips: ['Sunny: left after the escalator, through the Memory Garden, then left along the covered Hội An painted corridor. Rain: go straight along the covered corridor.', 'It is a different station from Hoi An 2, which goes to the Moon Kingdom.'],
  },
  { id: 'suoimo', name: 'Suoi Mo Station', kind: 'station', level: 'base', coords: [108.03034, 16.02566], blurb: 'Suoi Mo to Ba Na line. Lands mid-mountain, then a short funicular or walk to the Golden Bridge. Backup if Hoi An 1 is closed.', effort: 'moderate' },
  { id: 'toctien', name: 'Toc Tien Station', kind: 'station', level: 'base', coords: [108.03104, 16.02695], blurb: 'Starts the long Toc Tien to L\u2019Indochine line, which goes straight to the summit French Village (about 5.8 km, record-length ride).', effort: 'moderate' },
  { id: 'champa', name: 'Champa Station', kind: 'station', level: 'base', coords: [108.03038, 16.02713], blurb: 'Champa to Taiga line, straight to the summit near the spiritual area. About 800 m from the gate, the farthest of the base stations.', effort: 'hard', effortNote: 'The longest walk of the base stations.' },
]

export const MID_POINTS: ParkPoint[] = [
  {
    id: 'marseille', name: 'Marseille Station', kind: 'station', level: 'mid', coords: [107.99679, 15.99447],
    blurb: 'Where the Hoi An 1 cable car lands. A short ramp and escalator lead to the Golden Bridge.', time: '5 min', effort: 'easy', rainy: 'covered',
  },
  {
    id: 'goldenbridge', name: 'Golden Bridge (Cầu Vàng)', kind: 'sight', level: 'mid', coords: [107.99623, 15.99492],
    blurb: 'The 150 m walkway held by two giant stone hands, opened in 2018 at about 1,414 m. Flat, with ramps and escalators from the station. It is busiest from 10 AM to 3 PM.',
    time: '30 to 40 min', fee: 'Included in the ticket', effort: 'easy', effortNote: 'Flat and stroller friendly.', rainy: 'exposed',
    tips: ['Best photos from both ends of the bridge looking at the hands, and from the lawn below.', 'Mist is common. Keep a jacket handy and hold your daughter\u2019s hand: the railings are open lattice.'],
  },
  {
    id: 'jardin', name: 'Le Jardin d\u2019Amour gardens', kind: 'sight', level: 'mid', coords: [107.99468, 15.99644],
    blurb: 'Nine themed gardens on the lower plateau with flowers, fountains and sculptures, a few minutes\u2019 walk from the bridge. Pretty and gentle once you are down.',
    time: '30 min', fee: 'Included', effort: 'moderate', effortNote: 'Two slopes down are steep and the way back up can tire an adult pushing a stroller. The small funicular from Le Jardin Station to D\u2019amour Station does not run every day: ask.', rainy: 'exposed',
    tips: ['Good for a 4-year-old to run around. Slippery after rain.'],
  },
  { id: 'jardinstation', name: 'Le Jardin Station (funicular)', kind: 'station', level: 'mid', coords: [107.995, 15.99527], blurb: 'Top of the short mountain train that saves the steepest slope to the gardens. Not operating every day.', effort: 'easy' },
  {
    id: 'bordeaux', name: 'Bordeaux Station', kind: 'station', level: 'mid', coords: [107.9962, 15.99479],
    blurb: 'Starts the 5-minute Bordeaux to Louvre cable car up to the summit French Village. Reach it from near Starbucks by ramps and an escalator.', time: '10 min incl. walk', effort: 'easy', rainy: 'covered',
  },
  {
    id: 'cellar', name: 'Debay Wine Cellar', kind: 'sight', level: 'mid', coords: [107.99437, 15.99603],
    blurb: 'A tunnel dug by the French in 1923, the one real remnant of the colonial hill station. Underground steps, cool and dim.', time: '20 min', fee: '100,000 VND per person (extra)', effort: 'hard', effortNote: 'Steps and not wheelchair accessible. Skip with a stroller and a tired parent.', rainy: 'indoor',
  },
  {
    id: 'pagoda', name: 'Linh Ứng Pagoda and the 27 m Buddha', kind: 'spiritual', level: 'mid', coords: [107.99393, 15.99736],
    blurb: 'A pagoda and a 27 m Shakyamuni Buddha above the gardens. Not the 67 m Lady Buddha on Sơn Trà. Reached on foot only, with stairs. Shoulders and knees covered.', time: '35 to 45 min', fee: 'Included', effort: 'hard', effortNote: 'No escalator or lift. Steady stairs and slopes.', rainy: 'exposed',
    tips: ['Optional. If your mother is happy to climb, go slowly. Otherwise skip it: you still see the Buddha from the Golden Bridge area.'],
  },
  { id: 'bana', name: 'Ba Na Station (funicular to the bridge)', kind: 'station', level: 'mid', coords: [107.99498, 15.99802], blurb: 'Arrival station for the Suoi Mo line. A mountain train links it to the Golden Bridge and wine cellar.', effort: 'easy' },
  { id: 'debaystation', name: 'Debay Station', kind: 'station', level: 'mid', coords: [107.99493, 15.99886], blurb: 'Debay to Morin cable car to the French Village. Does not run every day.', effort: 'easy' },
]

export const SUMMIT_POINTS: ParkPoint[] = [
  {
    id: 'louvre', name: 'Louvre Station', kind: 'station', level: 'summit', coords: [107.98961, 15.99579],
    blurb: 'Where the Bordeaux cable car arrives at the summit Sun Kingdom. Restaurants, cafes and Fantasy Park are within a few minutes\u2019 walk on flat paving.', time: '5 min', effort: 'easy', rainy: 'covered',
  },
  {
    id: 'bharata', name: 'Bharata (Indian buffet, Arapang building)', kind: 'food', level: 'summit', coords: [107.98911, 15.99625],
    blurb: 'Indian and halal buffet on the 4th floor of the Arapang Building, right beside Louvre Station. About 380,000 VND per adult, open about 10:30 AM to 2:45 PM.', time: '60 min', fee: 'Buffet about 380,000 each (or in the combo ticket)', effort: 'easy', rainy: 'indoor',
    tips: ['Arrive before 1:30 PM. The kitchen can stop earlier on a quiet day.', 'Ask for child portions or a plate of rice and dal for your daughter.'],
  },
  { id: 'highlands', name: 'Highlands Coffee (rest stop)', kind: 'service', level: 'summit', coords: [107.98944, 15.9959], blurb: 'A coffee shop next to Louvre Station with seats. A good place for your mother to rest while your daughter has a snack.', effort: 'easy', rainy: 'indoor' },
  { id: 'fourseasons', name: 'Four Seasons Restaurant (buffet)', kind: 'food', level: 'summit', coords: [107.99, 15.99543], blurb: 'Alternative buffet near Louvre Station if Bharata is full.', effort: 'easy', rainy: 'indoor' },
  { id: 'diana', name: 'Golden Diana statue and Eclipse Plaza area', kind: 'sight', level: 'summit', coords: [107.98869, 15.99591], approx: true, blurb: 'Statues and a plaza just outside the station. Quick photos on the way to the village.', time: '10 min', fee: 'Included', effort: 'easy', rainy: 'exposed' },
  {
    id: 'fantasy', name: 'Fantasy Park (indoor)', kind: 'family', level: 'summit', coords: [107.9888, 15.99683],
    blurb: 'A huge indoor amusement park under the village with 100+ rides and games, cinemas and a wax museum. Open about 8:30 AM to 7 PM rain or shine. Included in the ticket, though prize games and some rides cost extra.',
    time: '90 min to 3 h', fee: 'Included in the ticket', effort: 'easy', effortNote: 'Lifts and flat floors.', rainy: 'indoor',
    tips: ['Your best rain plan for Dec 24, when the afternoon forecast is wet.', 'Rides have minimum heights. Staff measure her at the entrance.'],
  },
  { id: 'coaster', name: 'Alpine Coaster', kind: 'family', level: 'summit', coords: [107.98895, 15.99711], blurb: 'Outdoor toboggan ride, about 100,000 VND. Minimum height 110 cm, so your 4-year-old cannot ride it, but an adult could take a turn.', fee: 'About 100,000 VND (extra)', effort: 'easy', rainy: 'exposed' },
  {
    id: 'village', name: 'French Village: Square du Dôme and Saint Denis Church', kind: 'sight', level: 'summit', coords: [107.9878, 15.99736],
    blurb: 'A themed French village built for the resort, with a church, a square, cafes and a medieval fair. The streets are flat and cobbled, good for a slow stroll and photos.',
    time: '40 min', fee: 'Included', effort: 'easy', effortNote: 'Flat but cobbled. A stroller bumps along.', rainy: 'exposed',
    tips: ['It is a modern replica, not an old town. Come for the atmosphere and photos.'],
  },
  { id: 'beer', name: 'Beer Plaza', kind: 'food', level: 'summit', coords: [107.98774, 15.99834], blurb: 'Open plaza and buffet restaurant at the village, near L\u2019Indochine Station.', effort: 'easy', rainy: 'covered' },
  { id: 'indochine', name: 'L\u2019Indochine Station', kind: 'station', level: 'summit', coords: [107.98849, 15.99797], blurb: 'Where the long Toc Tien cable car arrives and departs. Your usual way down from the village.', time: '25 min ride down', effort: 'easy', rainy: 'covered', tips: ['Be here by about 4:15 PM and ask which line is running down.'] },
  { id: 'morin', name: 'Morin Station', kind: 'station', level: 'summit', coords: [107.98861, 15.99728], blurb: 'Debay to Morin cable car arrives here at the village. Not every day.', effort: 'easy' },
  { id: 'taiga', name: 'Taiga Station', kind: 'station', level: 'summit', coords: [107.98655, 15.99866], blurb: 'Where the Champa line arrives, beside the western spiritual area.', effort: 'moderate' },
  { id: 'moon', name: 'Lunar (Moon) Castle', kind: 'sight', level: 'summit', coords: [107.99213, 15.99307], approx: true, blurb: 'A castle with light-art rooms and a 4D cinema in the Moon Kingdom, about 400 m southeast of Louvre Station. Reached by a lava train or on foot.', time: '45 min', fee: 'Included', effort: 'moderate', rainy: 'indoor', tips: ['Optional. Use it if Fantasy Park is too busy.'] },
  {
    id: 'peak', name: 'Spiritual area and King Peak (1,487 m)', kind: 'spiritual', level: 'summit', coords: [107.98597, 15.9981], approx: true,
    blurb: 'Campanile tower, Linh Phong pagoda and temples on the western ridge, ending at the mountain top. Quiet and scenic, but uphill.', time: '40 min', effort: 'hard', effortNote: 'Steps and a long uphill walk. Skip with your mother and daughter.', rainy: 'exposed',
  },
]

export const ALL_POINTS: ParkPoint[] = [...BASE_POINTS, ...MID_POINTS, ...SUMMIT_POINTS]
