import type { PlaceDetails } from '@/types/trip'

export const CITY_DETAILS: Record<string, PlaceDetails> = {
  'cham-museum': {
    hours: { text: 'Daily 7:00 AM to 5:00 PM, including holidays and Tết (the city portal lists 7:30 AM). Allow an hour; arrive by 3:30 PM at the latest.', open: '07:00', close: '17:00' },
    fees: [{ label: 'Standard admission', vnd: 60000, note: 'Same for foreign and Vietnamese visitors. Free on Tết day 1, 29 March, Hùng Kings Day and 2 September.', kids: { rule: 'free', note: 'Children under 16 are free. Bring her passport or a copy as proof of age.' } }],
    checked: 'Museum website and Da Nang Resolution 47 (in force from 10 Jun 2026); checked December 2026.',
    bestTimeToVisit: 'Mid-afternoon is fine: the galleries are under cover and quiet. Your 3:00 PM slot leaves two hours before closing.',
    suggestedDuration: '1 hour',
    tips: ['Buy the ticket at the museum and show it at the gate.', 'The museum is by the western foot of the Dragon Bridge, so you can walk to the river afterwards.'],
    history: [
      'The collection began around 1892, when the French official Charles Lemire gathered about fifty Cham sculptures from ruined temples and village houses and set them in a public garden in Tourane (today\u2019s Da Nang). It nearly doubled in size within a few years.',
      'The archaeologist Henri Parmentier of the École française d\u2019Extrême-Orient argued that the pieces needed a proper museum. Construction began in 1915 on a hillock above the Han River, designed by the architects Delaval and Auclair from Parmentier\u2019s plans. It opened in 1919 as the Musée de Tourane with over 160 artifacts.',
      'Two wings were added in 1936 and the museum was renamed after Parmentier. Today it holds the world\u2019s largest collection of Cham sculpture, from the 5th to the 15th century: sandstone altars, dancers, Hindu gods and lions rescued from temple sites such as Mỹ Sơn, Trà Kiệu and Đồng Dương. Champa was an Indianised kingdom that ruled this coast for centuries, and Da Nang\u2019s old name \u201CDanak\u201D is Cham.',
    ].join('\n\n'),
    inside: [],
  },
  'da-nang-cathedral': {
    hours: {
      text: 'Sightseeing Monday to Saturday 8:00 to 11:30 AM and 1:30 to 4:30 PM. Closed to sightseers on Sundays. Mass is at 5:00 AM and 5:15 PM on weekdays.',
      open: '13:30',
      close: '16:30',
      note: 'Dec 25 is Christmas Day and a Friday. Expect special services and crowds; the nave is not reliably open to sightseers even in normal hours.',
    },
    fees: [{ label: 'Entry', vnd: 0, note: 'Free; donations optional.' }],
    checked: 'Parish visiting-hours notice and local guides, Nov 2026.',
    bestTimeToVisit: 'Early afternoon on a weekday, after the midday break. You can see the facade and grotto from the courtyard if the nave is shut.',
    tips: ['If the main gate on Trần Phú is shut, try the side gate on Yên Bái street.', 'Cover shoulders and knees. No photos during Mass.'],
    history: [
      'Da Nang Cathedral, the cathedral of the Diocese of Da Nang, opened in 1924 on Trần Phú street. It was designed by the French priest Louis Vallet in a French Gothic style with pointed arches, rose windows and a slim bell tower. Guides quote the tower at around 70 m.',
      'The pink is outside only: inside, the nave is white and yellow. Locals call it Nhà Thờ Con Gà, the Rooster Church, after the weathercock on top. Behind the church stands a replica of the Lourdes grotto from 1940, a quiet place that visitors can enter.',
    ].join('\n\n'),
    inside: [],
  },
  'han-market': {
    hours: { text: 'Daily about 6:00 AM to 7:00 PM.', open: '06:00', close: '19:00' },
    fees: [{ label: 'Entry', vnd: 0, note: 'Free. Bring small notes for snacks and souvenirs.' }],
    checked: 'Google Maps listing and city guides, Oct to Dec 2026.',
    bestTimeToVisit: 'Before 9:00 AM it is a neighbourhood market. Your 4:30 PM visit is busy but fine, and the market is open until 7:00 PM.',
    suggestedDuration: '45 to 75 minutes',
    tips: ['Haggle on clothes and souvenirs, not on food.', 'Dried mango, roasted coffee beans and sesame brittle travel well.'],
    history: [
      'Chợ Hàn, the Hàn Market, stands at 119 Trần Phú beside the Han River in the middle of Da Nang. A market has served this riverside since the French period, when the city was called Tourane, and guides usually date the current market to the 1940s.',
      'It is still the place locals shop. The ground floor is food, coffee and dried goods. The upper floors sell fabric, clothes and tailoring, where áo dài can be cut and stitched in a day or two. It is also the quickest way to see everyday Central Vietnam.',
    ].join('\n\n'),
    inside: [],
  },
  'dragon-bridge': {
    hours: {
      text: 'The bridge is lit every night. The fire and water show runs every Friday, Saturday and Sunday at 9:00 PM and lasts about 15 minutes. Extra shows are added on some public holidays.',
      open: '17:00',
      close: '22:00',
    },
    fees: [{ label: 'Watching the show', vnd: 0, note: 'Free from either riverbank.' }],
    checked: 'Tuổi Trẻ News (Aug 2026) and the Da Nang tourism portal; checked December 2026.',
    bestTimeToVisit: 'Arrive by 8:30 PM on a Friday to get a spot. Dec 25 is a Friday, so your plan lands on a show night.',
    suggestedDuration: '60 to 90 minutes',
    tips: [
      'Stand back from the dragon head on the east bank, in Sơn Trà, if you want to stay dry.',
      'Traffic across the bridge is stopped for the show. Walk instead of taking a car near 9:00 PM.',
    ],
    history: [
      'The Dragon Bridge (Cầu Rồng) opened on 29 March 2013, the anniversary of Da Nang\u2019s liberation. It is 666 m long and shaped like a golden dragon in the style of the Lý dynasty dragons of the 11th to 13th centuries, flying toward the East Sea. It links the city centre to the beach side of town.',
      'At 9:00 PM on weekends the head breathes fire in two rounds of nine bursts, followed by three rounds of water. The whole show lasts about 15 minutes.',
    ].join('\n\n'),
    inside: [],
  },
  'linh-ung-son-tra': {
    hours: {
      text: 'Free. Open roughly 6:00 AM to 6:00 PM (some sources say 9:00 PM). The Sơn Trà forest road barriers close at 5:30 PM from October to February.',
      open: '06:00',
      close: '18:00',
      note: 'The Sơn Trà board has paused visits in heavy rain (Oct 8 to 14 and from Nov 10, 2026). Check on the day.',
    },
    fees: [{ label: 'Entry', vnd: 0, note: 'Free. Parking and donations are voluntary.' }],
    checked: 'Da Nang tourism portal and local news, Oct to Dec 2026.',
    bestTimeToVisit: 'Before 8:00 AM it is quiet, and 9:00 AM is still before the tour buses. You will be out long before the 5:30 PM barriers.',
    suggestedDuration: '60 to 90 minutes',
    tips: [
      'Cover shoulders and knees at the main hall.',
      'Do not feed the macaques on the peninsula road.',
      'If the peninsula is closed for rain, use the time at Mỹ Khê Beach or the hotel instead.',
    ],
    history: [
      'Linh Ứng Bãi Bụt is on the Sơn Trà peninsula. Local tradition says a Buddha statue once washed ashore at Bãi Bụt and a small shrine was built to calm the sea for fishermen. The present complex was built from 2004 to 2010.',
      'The centrepiece is Quan Thế Âm, the Bodhisattva of compassion known in English as the Lady Buddha. The statue was planned at 32 m but finished at 67 m, on a lotus base about 35 m wide. She faces the sea because along this coast she is the patron of seafarers. Technically she is a Bodhisattva, not a Buddha.',
      'Behind her are courtyards of bonsai figs and white marble figures of arhats. The statue is lit at night, so you can see it from much of Da Nang, including Mỹ Khê beach.',
    ].join('\n\n'),
    inside: [],
  },
  'my-khe-beach': {
    hours: { text: 'Open access. Swim in daylight and near the lifeguards.', open: '00:00', close: '23:59' },
    fees: [{ label: 'Entry', vnd: 0, note: 'Free public beach.' }],
    checked: 'Local guides, Dec 2026.',
    bestTimeToVisit: 'Sunrise or the last hour before sunset (about 5:25 PM in late December). A mid-morning walk is fine too. The sea can be rough in December.',
    tips: ['Your hotel has its own beach at Non Nước, a few km south, so Mỹ Khê is optional.'],
    inside: [],
  },
  'hai-van-pass': {
    hours: { text: 'Open road, free. Go in daylight on a clear morning.', open: '06:00', close: '17:30' },
    fees: [{ label: 'Entry', vnd: 0 }],
    checked: 'Local guides, Dec 2026.',
    tips: ['Optional half-day excursion. Cloud often covers the summit in winter.'],
    inside: [],
  },
  'dad-airport': {
    hours: { text: 'Scoot counters open 3 hours before departure (2:55 PM) and close 60 minutes before (4:55 PM). Scoot advises arriving at least 120 minutes early (by 3:55 PM). Arriving about 3:00 PM is ideal.', open: '00:00', close: '23:59' },
    fees: [{ label: 'Entry', vnd: 0 }],
    checked: 'Flight times from your booking.',
    inside: [],
  },
}
