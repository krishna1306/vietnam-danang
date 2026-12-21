import type { ParkGuide, ParkLine } from '@/types/trip'
import { ALL_POINTS } from './banaPoints'

// Line geometry simplified from OpenStreetMap aerialway ways (checked Dec 2026). Order: first point to last point.
const LINES: ParkLine[] = [
  {
    id: 'hoian1', name: 'Hoi An 1 to Marseille', from: 'Hoi An Station (base)', to: 'Marseille Station (Golden Bridge)', color: '#E4572E', minutes: '15 to 20 min', recommended: true,
    note: 'The quickest, simplest way to the Golden Bridge and the nearest station to the gate (about 500 m). Cabins carry 12 people. Opened March 2022, about 5.3 km long. Runs on most days.',
    coords: [[107.99679, 15.99447], [108.00227, 15.99931], [108.00586, 16.0025], [108.01004, 16.00619], [108.01438, 16.01003], [108.01993, 16.01495], [108.02334, 16.01796], [108.02681, 16.02102], [108.03001, 16.02386], [108.03177, 16.02541]],
  },
  {
    id: 'toctien', name: 'Toc Tien to L\u2019Indochine', from: 'Toc Tien Station (base)', to: 'L\u2019Indochine Station (French Village)', color: '#157A8C', minutes: 'About 20 min', recommended: true,
    note: 'The long record-breaking line, straight to the summit with no change. Your best way down from the French Village, or the way up if Hoi An 1 is closed.',
    coords: [[108.03084, 16.02705], [108.02637, 16.02398], [108.02131, 16.0205], [108.01822, 16.01838], [108.01344, 16.0151], [108.00983, 16.01262], [108.00768, 16.01114], [108.00153, 16.00692], [107.99688, 16.00373], [107.99263, 16.00081], [107.98849, 15.99797]],
  },
  {
    id: 'champa', name: 'Champa to Taiga', from: 'Champa Station (base)', to: 'Taiga Station (west of the village)', color: '#8E5BD6', minutes: 'About 20 min',
    note: 'Straight to the summit near the spiritual area. The base station is the farthest walk, about 800 m from the gate.',
    coords: [[108.03038, 16.02713], [108.02831, 16.02579], [108.02399, 16.02298], [108.01913, 16.01981], [108.01255, 16.01552], [108.00729, 16.0121], [107.99314, 16.00288], [107.98655, 15.99866]],
  },
  {
    id: 'suoimo', name: 'Suoi Mo to Ba Na', from: 'Suoi Mo Station (base)', to: 'Ba Na Station (mid-mountain)', color: '#6FA63A', minutes: '15 to 20 min',
    note: 'Lands mid-mountain. A short mountain train then links to the Golden Bridge. Backup if Hoi An 1 is closed.',
    coords: [[108.03011, 16.02566], [108.02672, 16.02297], [108.02377, 16.02061], [108.01092, 16.01056], [108.00617, 16.00685], [108.00121, 16.00296], [107.9979, 16.00037], [107.99508, 15.99812]],
  },
  {
    id: 'bordeaux', name: 'Bordeaux to Louvre', from: 'Bordeaux Station (Golden Bridge level)', to: 'Louvre Station (summit)', color: '#2B7FD6', minutes: '5 min', recommended: true,
    note: 'Links the two levels. A short ride with ramps and escalators at the bridge end and flat ground at the summit end.',
    coords: [[107.9962, 15.99479], [107.99418, 15.99507], [107.99275, 15.99528], [107.99182, 15.99541], [107.98982, 15.99569]],
  },
  {
    id: 'debay', name: 'Debay to Morin', from: 'Debay Station (mid-mountain)', to: 'Morin Station (French Village)', color: '#D4A017', minutes: '5 min',
    note: 'A second link between the levels. Does not run every day, so use Bordeaux to Louvre.',
    coords: [[107.99477, 15.99886], [107.99329, 15.99847], [107.99036, 15.99769], [107.98877, 15.99727]],
  },
]

export const BANA_GUIDE: ParkGuide = {
  title: 'Bà Nà Hills deep dive',
  intro: 'Bà Nà is not one place but two mountain levels joined by cable cars: the Golden Bridge and gardens at mid-mountain, and the French Village, Fantasy Park and restaurants on the 1,487 m summit, about 1 km apart. This guide is built for a 55-year-old and a 4-year-old: minimal stairs, a rain plan for the wet afternoon, and an order that gets the open-air sights done before the rain.',
  officialMap: { label: 'Sun World official map and guide, 2026', url: 'https://sunworld.vn/vi/banahills/tin-tuc-sunworld/sun-world-ba-na-hills-so-do-chi-tiet-huong-dan-tham-quan-tron-ven-2026-19250' },
  checked: 'Sun World official 2026 map and price notes, Live Da Nang map guide (checked 28 Nov 2026), Hoi An Day Trip station and drop-off guides, OpenStreetMap coordinates; December 2026.',
  sources: [
    'Sun World Ba Na Hills, "Sơ đồ chi tiết & hướng dẫn tham quan 2026" (19 May 2026)',
    'Sun World park map PDF (zones, stations, services)',
    'Live Da Nang, "Ba Na Hills map 2026" (checked 28 Nov 2026)',
    'Hoi An Day Trip Company: drop-off point, Hoi An Station and walking guides',
    'OpenStreetMap (station, attraction and cable line coordinates)',
  ],
  recommendedLineId: 'hoian1',
  alerts: [
    'Check which cable cars run today. Wind, fog and maintenance close lines, and some lines (Debay to Morin, the mountain trains) do not run every day. The schedule is shown on TV screens at the ticket counters.',
    'The last main cable car down can be about 5 PM on the 2026 schedule. Be at L\u2019Indochine Station by about 4:15 PM and confirm the last descent at the information counter.',
    'Dec 24 is Christmas Eve. Expect crowds and a wet afternoon (the forecast shows rain probability climbing from late morning). Do the open-air sights first and keep Fantasy Park and lunch for the wet hours.',
    'The child ticket depends on height, measured at the gate in shoes: under 1 m is free, 1 m to 1.4 m is 800,000 VND. Your 4-year-old may be right on the line.',
    'Outside food and drinks are not allowed and bags are checked before the cable car.',
  ],
  arrival: [
    { title: 'Go by Grab or a private car to the main entrance', detail: 'About 35 to 40 km from the Sheraton, 60 to 75 minutes. Ask for "Sun World Ba Na Hills main entrance". One way is about 300,000 to 500,000 VND; a driver who waits and brings you back is about 700,000 to 1,000,000 VND round trip, which is worth it because few cars wait after 5 PM.' },
    { title: 'Drop-off: car park 2 or 3, then the free shuttle', detail: 'After 8:00 AM cars stop at Parking Lot 2 (about 200 m) or Lot 3 (about 600 m). The free air-conditioned shuttle takes 2 to 7 minutes. Take it with your mother and daughter.', pointId: 'parking' },
    { title: 'Main entrance: tickets, bag check, stroller', detail: 'Use the pre-bought ticket. Children are measured here. Consider the Wow Pass for the priority lane and a private lift. A folding stroller fits in the cable car. Your daughter can nap in it, but the French Village is cobbled.', pointId: 'entrance' },
    { title: 'Walk to Hoi An Station (Hoi An 1)', detail: 'Through the Công Thành gate, up the escalator (or the lift), then follow the signs. Sunny: left through the Memory Garden and the covered Hội An corridor. Rainy: straight along the covered corridor. About 500 m, and 20 to 30 minutes in the morning crowd.', pointId: 'hoian1' },
    { title: 'Ride Hoi An 1 to Marseille', detail: 'The line to take. 15 to 20 minutes, 12 per cabin, the quickest way to the Golden Bridge. If it is closed today, use Suoi Mo to Ba Na (then the short funicular), or go straight up to the summit on Toc Tien to L\u2019Indochine and come down to the bridge by Louvre to Bordeaux.', pointId: 'marseille' },
  ],
  lines: LINES,
  points: ALL_POINTS,
  steps: [
    { n: 1, title: 'Cable car up: Hoi An 1 to Marseille', pointId: 'marseille', ride: { lineId: 'hoian1', reverse: true }, clock: '10:35 AM', duration: '20 min', why: 'The quickest line to the Golden Bridge, and the nearest to the gate.', family: 'Seats for everyone and a flat exit with a ramp and escalator. Strollers fold into the cabin.' },
    { n: 2, title: 'FIRST: Golden Bridge', pointId: 'goldenbridge', clock: '10:55 AM', duration: '40 min', why: 'The signature sight. Do it first, while the cloud base is highest and before the afternoon rain.', family: 'Flat and stroller friendly. Hold your daughter\u2019s hand: the railing is open lattice. Keep a jacket handy for mist.' },
    { n: 3, title: 'SECOND: Le Jardin d\u2019Amour gardens', pointId: 'jardin', clock: '11:40 AM', duration: '35 min', why: 'Colourful, photogenic and a gentle place for a 4-year-old to run around.', family: 'The slopes down are steep. Use the small funicular from Le Jardin Station if it runs today, and pace your mother on the way back up.' },
    { n: 4, title: 'Skip for now: Linh Ứng Pagoda and Buddha', pointId: 'pagoda', clock: '12:15 PM', duration: '40 min', skip: true, why: 'The 27 m Buddha is lovely but reached only by stairs.', family: 'Do it only if your mother is feeling strong and your daughter can walk. Otherwise skip it and save energy for the summit.' },
    { n: 5, title: 'Up to the summit: Bordeaux to Louvre', pointId: 'louvre', ride: { lineId: 'bordeaux' }, clock: '12:20 PM', duration: '15 min', why: 'A 5-minute ride lifts you to the French Village level.', family: 'Ramps and an escalator from near Starbucks at the bridge end, flat ground at the summit end.' },
    { n: 6, title: 'Lunch at Bharata', pointId: 'bharata', clock: '12:45 PM', duration: '60 min', why: 'Indian buffet two minutes from the station, as you planned.', family: 'Order before 1:30 PM. It is warm and dry, a good rest for your mother before the afternoon.' },
    { n: 7, title: 'Fantasy Park (indoor)', pointId: 'fantasy', clock: '1:50 PM', duration: '90 min', why: 'Your rain shelter during the wettest hours, with rides and games for a 4-year-old.', family: 'Flat and lift-served. Alpine Coaster needs 110 cm, so she cannot ride it, but she can play in the park.' },
    { n: 8, title: 'French Village stroll and photos', pointId: 'village', clock: '3:25 PM', duration: '40 min', why: 'The flat, photogenic square and church area when the rain eases.', family: 'Flat but cobbled. Coffee or a snack at Highlands Coffee gives your mother a seat.' },
    { n: 9, title: 'Ride down: L\u2019Indochine to Toc Tien', pointId: 'indochine', ride: { lineId: 'toctien', reverse: true }, clock: '4:15 PM', duration: '25 min', why: 'A direct ride to the base with no change, and you are down before the last cars.', family: 'Confirm which line is running at the information counter first. Your driver or the shuttle waits at the base.' },
  ],
  alternatives: [
    { title: 'If Hoi An 1 is closed', detail: 'Take Suoi Mo to Ba Na (short funicular to the Golden Bridge), or go straight up Toc Tien to L\u2019Indochine, do the village and lunch first, then ride Louvre to Bordeaux down to the bridge.' },
    { title: 'If it is already raining at the gate', detail: 'Go summit-first on Toc Tien. Do lunch and Fantasy Park, and only walk the Golden Bridge if the cloud lifts around 3 PM. Take the covered corridor, not the garden path, to the station.' },
    { title: 'Leave earlier', detail: 'Leaving the hotel at 8:00 instead of 8:30 puts you on the bridge about 30 minutes sooner, before the 10 AM to 3 PM crowd and before the rain builds.' },
    { title: 'Free Sun World bus (until 31 Dec 2026)', detail: 'Leaves central Da Nang at 8:30, reaches the base about 9:50 and returns at 15:00. Register a day ahead. It does not fit a 4:15 PM descent, so Grab is better for you.' },
  ],
  forFamily: [
    'Bring a light folding stroller, or rent one at the park. The cable car takes folding strollers, but the French Village is cobbled and the garden slopes are steep.',
    'It is cool and misty on the mountain, roughly 8 to 10 degrees colder than Da Nang. Pack a light jacket for your mother and a warm layer, socks and a hat for your daughter.',
    'Plan a rest every 90 minutes: Highlands Coffee by Louvre Station, Bharata at lunch, or any cafe at the base.',
    'Toilets are at the base and in the village. Go before each cable car ride.',
    'Stairs to avoid with your mother: Debay Wine Cellar, Linh Ứng Pagoda and King Peak. None of them has a lift or escalator.',
    'Some places have height limits for rides, and the child ticket is by height, so measure your daughter in shoes before you go.',
  ],
}
