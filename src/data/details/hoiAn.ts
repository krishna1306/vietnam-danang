import type { PlaceDetails } from '@/types/trip'

export const HOI_AN_DETAILS: PlaceDetails = {
  hours: {
    text: 'Old Town walking zone 9:00 AM to 9:00 PM in winter. Ticket booths about 7:30 AM to 9:30 PM.',
    open: '09:00',
    close: '21:00',
    note: 'Most ticketed houses and assembly halls close around 5:30 PM. You arrive at 5:00 PM, so use the first half hour for one hall, then spend the evening on the bridge, the river and the market.',
  },
  fees: [
    { label: 'Old Town ticket (bridge or Quan Công + 1 museum + 3 sites)', vnd: 120000, note: 'Valid up to 3 days. A cheaper 80,000 ticket covers 3 sites. Buy only at official booths.', kids: { rule: 'free', note: 'Children under 16 are free. Carry her passport or a copy in case staff ask for proof of age.' } },
    { label: 'Hoài River boat with candle lanterns', vnd: 200000, unit: 'boat of 2', optional: true, note: 'Reported range 170,000 to 220,000 per boat. Agree the price first.' },
    { label: 'Floating paper lantern', vnd: 20000, optional: true, note: 'Usually 10,000 to 20,000.' },
  ],
  checked: 'Hội An Heritage Centre notice (Jan 2026) and Da Nang resolution (Aug 2026); checked December 2026.',
  bestTimeToVisit:
    'Sunset to about 8:30 PM, when the lanterns are lit and the day trippers have left. For the heritage houses come in the morning (they close around 5:30 PM).',
  suggestedDuration: '2 to 4 hours (evening visit)',
  tips: [
    'The monthly Full Moon Lantern night is on the 14th lunar day. For December 2026 most sources say Tuesday Dec 22; a few say the 23rd. The lanterns are lit every night, but the electricity-off program may not run on Dec 23.',
    'Christmas events are listed in the Old Town on Dec 24 and 25, so expect crowds tomorrow too.',
    'Cars cannot enter the Old Town. Your Grab drops you at the edge and you walk.',
  ],
  history: [
    'From the 15th to the 19th century Hội An was Faifo, one of Southeast Asia\u2019s busiest trading ports. Japanese, Chinese, Dutch and Indian merchants came for silk, ceramics and spices. Each community built its own houses and halls, which is why the town mixes Vietnamese, Chinese and Japanese styles in a few streets.',
    'The Japanese Covered Bridge (Chùa Cầu) was built by the Japanese community in the early 17th century. It has a roof so people could shelter from sun and rain, and guardian dog and monkey statues at each end. It reopened on 3 August 2024 after a restoration that began in December 2022.',
    'In the late 19th century silt blocked the Thu Bồn river mouth and ships moved to Da Nang. Hội An lost its trade and, ironically, escaped modern rebuilding. UNESCO listed the Ancient Town as a World Heritage site in 1999.',
    'Today the lantern tradition is the draw. Silk lanterns hang from shopfronts, paper lanterns float on the Hoài River, and on the 14th day of each lunar month the town switches off its electric lights for a night of candles and folk performances.',
  ].join('\n\n'),
  inside: [
    { name: 'Buy the Old Town ticket', time: '5:00 PM', duration: '10 min', fee: '120,000', hours: 'Booths 7:30 AM to 9:30 PM', detail: 'Use an official booth, for example on the Japanese Bridge side or by the Hoài River. Keep the ticket for checks.', story: 'The ticket also covers the street performances scheduled at set times each day.' },
    { name: 'Phúc Kiến (Fujian) Assembly Hall', time: '5:10 PM', duration: '25 min', fee: '1 ticket coupon', hours: 'About 8:00 AM to 5:30 PM', detail: 'Go here first because it closes soonest. Dragon gate, courtyards and hanging incense coils.', story: 'Built by the Fujian community and dedicated to Thiên Hậu, the goddess of the sea.' },
    { name: 'Japanese Covered Bridge (Chùa Cầu)', time: '5:40 PM', duration: '15 min', fee: '1 ticket coupon', hours: 'Crossing about 3:00 PM to 10:00 PM', detail: 'Walk across and look at the small shrine inside. Photograph it again once the lanterns are lit.', story: 'Early 17th century. Restored and reopened in August 2024.' },
    { name: 'Riverside lanterns at dusk', time: '5:55 PM', duration: '20 min', fee: 'Free', hours: 'Walking zone 9:00 AM to 9:00 PM', detail: 'Walk Bạch Đằng and Nguyễn Phúc Chu streets as the lanterns come on.', story: 'The town grew along this river, and the waterfront is still its centre of evening life.' },
    { name: 'Lantern boat on the Hoài River (optional)', time: '6:15 PM', duration: '20 min', fee: '170,000 to 220,000 per boat', hours: 'Late afternoon to about 9:30 PM', detail: 'Floating candle lanterns are released from the boat. Queues are shorter before 7:00 PM.', story: 'Wishes are made as the lantern drifts away.' },
    { name: 'An Hội Night Market', time: '6:35 PM', duration: '25 min', fee: 'Free to walk', hours: 'About 5:00 PM to 10:00 PM', detail: 'Across the An Hội bridge on Nguyễn Hoàng street. Silk lanterns, snacks and handicrafts.', story: 'Haggle on goods, not on food.' },
  ],
}
