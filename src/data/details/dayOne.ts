import type { PlaceDetails } from '@/types/trip'

export const DAY_ONE_DETAILS: Record<string, PlaceDetails> = {
  'marble-mountains': {
    hours: {
      text: 'Daily 7:00 AM to 5:00 PM (the national tourism authority lists 5:30 PM). Ticket counters stop selling around 5:00 PM.',
      open: '07:00',
      close: '17:00',
    },
    fees: [
      { label: 'Thủy Sơn entry (pagodas, Huyền Không Cave)', vnd: 40000, kids: { rule: 'free', note: 'Children under 6 are free.' } },
      { label: 'Glass lift, one way up', vnd: 15000, note: 'Return lift is another 15,000. Walking down is easy.', kids: { rule: 'free', note: 'Children under 6 are free.' } },
      { label: 'Âm Phủ Cave', vnd: 20000, optional: true, note: 'Separate ticket at the foot of the mountain.', kids: { rule: 'free', note: 'Children under 6 are free.' } },
    ],
    checked: 'Da Nang tourism list (Jan 2026) and the site board notice (Nov 2026). Cash only was reported in December.',
    bestTimeToVisit:
      'Huyền Không Cave is brightest from about 10:00 AM to 3:00 PM, so your 10:40 AM arrival is well timed. Come at 7:00 AM instead if you want cool air and no queues.',
    suggestedDuration: '1.5 to 3 hours',
    tips: [
      'Cover shoulders and knees. Take shoes and hats off inside the pagodas.',
      'Since late November 2026 tickets are meant to be sold at one counter in the car park in front of Âm Phủ Cave. If you see a booth at a gate, use that.',
      'Do not touch the carved inscriptions or write on the rock.',
    ],
    history: [
      'Ngũ Hành Sơn is a cluster of limestone and marble hills rising from the coastal sand, covering about 2.2 square kilometres. Emperor Minh Mạng named them the Five Elements Mountains in 1837. Each hill carries an element: Thủy (water), Kim (metal), Mộc (wood), Thổ (earth) and Hỏa (fire). Hỏa has two peaks, so there are really six.',
      'The hills were sacred long before the Nguyễn kings. The Cham worshipped here, and Buddhist pagodas followed: Tam Thai dates from 1630, and in 1826 Minh Mạng ordered nine statues and three large bells for it. Emperors, officials and monks also carved poems into the rock. The mountains hold 78 of these inscriptions, 76 in classical Chinese and two in Nôm, dating from the early 1600s to the 1960s. UNESCO added them to its Asia-Pacific Memory of the World register in 2022.',
      'You climb one peak, Thủy Sơn, the largest. It has nine caves, several pagodas and two lookout terraces. The cave you came for is Huyền Không: sunlight falls through holes in the roof onto a seated Buddha and drifting incense smoke. About thirty of the inscriptions are in this one cave, so look at the walls as well as the light.',
      'At the foot of the mountain, the Non Nước village has long carved the marble, which is why white stone statues line the road outside.',
    ].join('\n\n'),
    inside: [
      { name: 'Tickets and glass lift', time: '10:40 AM', duration: '10 min', fee: '40,000 entry + 15,000 lift up', hours: '7:00 AM to 5:00 PM', detail: 'Buy tickets at the counter in the Âm Phủ car park, then take the glass lift up to save your legs.', story: 'The lift runs beside the rock face and replaces a stone stairway of more than 150 steps.' },
      { name: 'Linh Ứng Pagoda (Marble Mountains)', time: '10:55 AM', duration: '15 min', fee: 'Included', hours: 'During site hours', detail: 'First stop at the top. It sits with its back to the rock and faces the sea.', story: 'Not the same as the Linh Ứng Pagoda with the 67 m statue on Sơn Trà. This one is much smaller.' },
      { name: 'Vọng Hải Đài sea-watching terrace', time: '11:10 AM', duration: '10 min', fee: 'Included', hours: 'During site hours', detail: 'A few steps from the pagoda. Look over the beach and the open sea.', story: 'On a clear day you can see the Cù Lao Chàm islands to the south-east.' },
      { name: 'Tam Thai Pagoda', time: '11:25 AM', duration: '20 min', fee: 'Included', hours: 'During site hours', detail: 'Tiled roofs, dragon ridge ornaments, statues and bells.', story: 'Built in 1630. In 1826 Emperor Minh Mạng ordered nine statues and three large bells for it.' },
      { name: 'Huyền Không Cave', time: '11:45 AM', duration: '30 min', fee: 'Included', hours: 'Best light 10:00 AM to 3:00 PM', detail: 'Walk down about twenty steps into the largest cave. Wait for the shafts of light.', story: 'A seated Buddha and shrines sit under holes in the roof. About thirty carved poems are on the walls.' },
      { name: 'Tàng Chơn cave and Vọng Giang Đài lookout', time: '12:15 PM', duration: '15 min', fee: 'Included', hours: 'During site hours', detail: 'A smaller cave, then the river-watching terrace near the summit for a view of the plain and the city.', story: 'Tàng Chơn and Hoa Nghiêm caves also hold carved inscriptions.' },
      { name: 'Âm Phủ Cave (optional)', time: 'Skip today', duration: '30 min', fee: '20,000, separate ticket', hours: '7:00 AM to 5:00 PM', detail: 'Cave at the southern foot with coloured lights and shrines. Skip if you want lunch on time.', story: 'Âm Phủ means the underworld. The cave gets darker the deeper you go.' },
    ],
  },
  'duck-stop-hoi-an': {
    hours: {
      text: 'Daily 8:30 AM to 5:00 PM. The ducks rest from 12:00 to 1:00 PM. Visits run in time slots every 30 minutes (8:30 to 11:30 AM and 1:30 to 5:00 PM).',
      open: '08:30',
      close: '17:00',
      note: 'Book a slot first on +84 328 666 645 (also WhatsApp). Waits of up to an hour were reported without one.',
    },
    fees: [
      { label: 'Duck activity (feeding, massage, guide, photos, buffalo)', vnd: 200000, note: 'Children under 6 are free. Older guides still list 100,000, so carry 200,000 each.', kids: { rule: 'free', note: 'Children under 6 are free (official farm site).' } },
    ],
    checked: 'Farm website and booking listings, 16 December 2026.',
    bestTimeToVisit: 'Take a slot after 1:30 PM (the ducks rest at noon). A 2:45 PM arrival fits your route and the farm closes at 5:00 PM.',
    suggestedDuration: '45 to 60 minutes',
    tips: [
      'There are two unrelated Duck Stops. You want the one in An Mỹ, Hội An (Plus Code V9V3+W35, about 15.8955, 108.3532). The other is in Phong Nha, 330 km north.',
      'Some Grab drivers do not know the farm. Ask for Roving Chill House, 100 m away, or use the coordinates.',
      'Wear shoes you can slip off. You will be barefoot for the duck massage.',
    ],
    history: [
      'Duck Stop Hội An is a small working duck farm in the rice fields of An Mỹ village, on the eastern edge of Hội An, about 5 to 6 km from the old town. Ducks are an ordinary part of the countryside here. The farm turned the herding into a short experience: a guide hands you a stick, you lead the flock through the paddies, and the ducks follow.',
      'The most talked-about part is the duck foot massage. Feed is scattered around your feet and shins and dozens of ducks peck at it in unison, which tickles. The visit also includes feeding ducklings, a water buffalo, and a short talk on duck care, habits and egg farming.',
      'Expect it to be short and busy. Each group gets its own guide and its own pen, and most visits last 30 to 60 minutes.',
    ].join('\n\n'),
    inside: [
      { name: 'Check in for your booked slot', time: '2:45 PM', duration: '5 min', fee: '200,000 each', hours: '8:30 AM to 5:00 PM', detail: 'Pay at the gate, store bags in the lockers and put on the slippers and hat.', story: 'Slots are every 30 minutes so the ducks get breaks.' },
      { name: 'Be the duck leader', time: '2:50 PM', duration: '20 min', fee: 'Included', hours: 'Slots until 5:00 PM', detail: 'Walk the flock through the paddies with your guide.', story: 'The flock follows whoever walks in front, which is why it works as a game.' },
      { name: 'Duck foot massage and ducklings', time: '3:10 PM', duration: '15 min', fee: 'Included', hours: 'Slots until 5:00 PM', detail: 'Sit barefoot while the ducks nibble feed around your feet, then feed the ducklings.', story: 'Guides take photos for you, so you can keep your phone in the locker.' },
      { name: 'Water buffalo and farm animals', time: '3:25 PM', duration: '10 min', fee: 'Included', hours: 'Slots until 5:00 PM', detail: 'Meet the buffalo and, if offered, ride it for a photo.', story: 'The water buffalo is a traditional farm animal of Vietnamese rice country.' },
    ],
  },
  'bay-mau-coconut-forest': {
    hours: {
      text: 'About 7:30 AM to 6:30 PM on the city tourism page (8:00 AM to 6:00 PM in its price table). Start your boat before 5:00 PM for a full ride.',
      open: '08:00',
      close: '18:00',
    },
    fees: [
      { label: 'Entrance ticket', vnd: 30000, kids: { rule: 'free', note: 'Children under 16 are exempt from the forest entry fee (city resolution 94/2026).' } },
      { label: 'Basket boat, 45 minutes (per boat of 2)', vnd: 150000, unit: 'boat of 2', note: '180,000 for 60 minutes. Agree the price per boat before boarding.', kids: { rule: 'seat', note: 'A child takes a seat, and a boat carries two. Ask the rower whether she can sit on a parent\u2019s lap, which could save a boat.' } },
      { label: 'Extra spinning-boat show', vnd: 100000, optional: true, note: 'The city list says the show is included, but some boats charge extra. Ask first.' },
    ],
    checked: 'Da Nang city tourism portal (Apr 2026), city news (May 2026); checked December 2026.',
    bestTimeToVisit: 'Early morning or late afternoon. Your 3:45 PM start is in the late-afternoon window and leaves time to reach Hội An for dusk.',
    suggestedDuration: '60 to 75 minutes',
    tips: [
      'Two separate charges: the entrance ticket goes to the ward, the boat fare goes to the rower. Do not mix them up.',
      'Life jackets are compulsory. Boats carry two people.',
      'Prices rise on holidays. Dec 24 is Christmas Eve, so confirm the fare before you board.',
    ],
    history: [
      'Bảy Mẫu is a forest of nipa palms (Nypa fruticans, the water coconut) in Cẩm Thanh village, where the Hội An rivers meet the sea. Local accounts say settlers brought the first seedlings from the Mekong Delta around 200 years ago; some families say it was in the 18th century. The palms thrived in the brackish water, and the forest grew from a few hectares into more than 100.',
      'The name means roughly seven mẫu, a traditional land measure, and refers to the forest\u2019s original size. The dense canopy and maze of canals made it a hiding place. From 1967 until the liberation of Hội An it was a shelter and staging area for revolutionary units. Residents say shrapnel could not get through the thick palms.',
      'Since 2009 the forest has been protected and managed for eco-tourism. It sits in the buffer zone of the Cù Lao Chàm\u2013Hội An UNESCO Biosphere Reserve. The palm roots also protect the coast from erosion and storm waves.',
      'The round basket boat (thúng) is a fishermen\u2019s craft used all along the Vietnamese coast. Here, rowers paddle you under the palms, spin the basket for a show, and sometimes stop to catch crabs.',
    ].join('\n\n'),
    inside: [
      { name: 'Buy entrance and boat tickets', time: '3:45 PM', duration: '10 min', fee: '30,000 each + 150,000 per boat', hours: '8:00 AM to 6:00 PM', detail: 'Tickets are sold at the reception inside the village. Several entrances exist; Trần Nhân Tông street is one.', story: 'The entrance fee is collected by the ward, the boat fare by the rower.' },
      { name: 'Basket boat through the nipa canals', time: '3:55 PM', duration: '45 min', fee: 'Included in the boat fare', hours: 'Last full ride about 5:00 PM', detail: 'Glide under the palms. Take the 45-minute ride; 60 minutes costs 180,000 per boat.', story: 'The rower may stop to explain village life and take photos for you.' },
      { name: 'Basket-spinning show and folk singing', time: '4:30 PM', duration: '10 min', fee: 'Listed as included; ask', hours: 'During boat hours', detail: 'The rower spins the basket on the water to music.', story: 'It is a performance, and a fun one, but optional.' },
      { name: 'Crab fishing (optional)', time: '4:40 PM', duration: '10 min', fee: 'Ask before joining', hours: 'During boat hours', detail: 'Some boats stop so you can try catching crabs the local way.', story: 'Part of the daily life of the villagers who live on the water.' },
    ],
  },
}
