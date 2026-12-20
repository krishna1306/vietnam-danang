import type { AdviceCard, ExtraSuggestion, SweepSpot } from './types'

export const ADVICE: AdviceCard[] = [
  {
    id: 'bana', art: 'jacket', days: 'Dec 24', trigger: 'cool',
    title: 'Bà Nà is a different climate',
    body: 'The summit sits at about 1,400 m, often 8 to 10 °C cooler than the coast, with wind and mist. Wear the jacket and jeans, bring dry socks, and keep your phone in a waterproof case. On a rainy forecast, leave the big camera in the hotel and take the compact.',
    items: ['Arrow Casual Jacket', 'Jeans', 'Casual Socks', 'Lumix LX100 II Panasonic Camera'],
  },
  {
    id: 'rain', art: 'raincoat', days: 'Dec 23 to 25', trigger: 'rain',
    title: 'Pack for rain, not for an umbrella',
    body: 'Cable car queues, wind and a basket boat make umbrellas awkward. Use the raincoat as your first layer and the pocket umbrella for Hội An evenings. Bag anything that must stay dry, and carry a spare dry pair of socks in the day bag.',
    items: ['Rain Coats', 'Umbrella Blue Pocket', 'Waterproof pouch', 'Waterproof phone case'],
  },
  {
    id: 'uv', art: 'sunscreen', days: 'Dec 23, 25, 26', trigger: 'uv',
    title: 'The sun is strong at midday',
    body: 'UV reaches 6 to 7 between 11 AM and 2 PM, even under cloud. Apply sunscreen 20 minutes before going out and again every two hours, and wear the cap and sunglasses. Your list only has face sunscreen, so add a body one.',
    items: ['Face Sunscreen', 'Puma Cap', 'Rayban Glasses', 'Swim T-Shirts'],
  },
  {
    id: 'shoes', art: 'slipon', days: 'Dec 23, 25', 
    title: 'Shoes you can take off in seconds',
    body: 'Pagodas, the cathedral courtyard and the duck farm all need shoes off. The Marble Mountains steps are polished and slick when wet. Wear grippy running shoes for climbing and keep slip-ons for temples and evenings.',
    items: ['Adidas Running Shoes', 'Skechers Slip-Ons', 'Waterproof Sandals'],
  },
  {
    id: 'dress', art: 'shirt', days: 'Dec 23, 24, 26',
    title: 'Cover shoulders and knees at temples',
    body: 'The Marble Mountains pagodas, Linh Ứng and the Bà Nà pagoda expect covered shoulders and knees. A light long-sleeve shirt doubles as UV protection. Pack knee-length shorts or wear jeans on temple days.',
    items: ['Casual Shirts', 'Casual Shorts', 'Jeans'],
  },
  {
    id: 'boat', art: 'pouch', days: 'Dec 23',
    title: 'Basket boat and duck farm: protect electronics',
    body: 'You will be barefoot at the duck farm and afloat in a round boat. Put the phone in the waterproof case, wallet and keys in the pouch, and use the Insta360 GO 3S II for photos instead of the Sony.',
    items: ['Waterproof phone case', 'Waterproof pouch', 'Insta360 GO 3S II + Monopod'],
  },
  {
    id: 'camera', art: 'camera', days: 'Dec 23 to 25',
    title: 'Lean camera kit, heavy gear stays home',
    body: 'Sony A7 IV with the 24-70 f2.8, the small tripod and the remote trigger cover lanterns, Golden Bridge and the Dragon Bridge fire show. Add the compact Lumix and the Insta360 for wet days. The large tripod, flash and 35 L bag are not worth the weight.',
    items: ['Sony Alpha 7 IV', 'Sigma 24-70mm Art f2.8', 'Small Tripod for Lumix / Sony', 'Remote Trigger for Sony'],
  },
  {
    id: 'fog', art: 'lens', days: 'Dec 23 to 25',
    title: 'Lens fogging from air-conditioning to humidity',
    body: 'Moving from a cold room into 90 percent humidity fogs lenses. Leave the camera in its bag for about 15 minutes after you step outside. A lens cloth and a few silica gel sachets in the bag help a lot.',
    items: ['Camera Sling Bag (Camera + 1 Lens)'],
  },
  {
    id: 'power', art: 'cablepouch', days: 'All trip',
    title: 'Power and charging',
    body: 'Vietnam uses 220 V and 50 Hz with Type A and C sockets (newer hotels sometimes Type F). Singapore Type G plugs need the adapter in your cable pouch. Charge the camera batteries, the watch and the power bank every night, and keep spare lithium batteries and the power bank in the cabin bag.',
    items: ['Lego Cable Pouch', 'Power Bank + 3-in-1 Cable', 'Sony Camera Charger Kit', 'Garmin Watch Charger'],
  },
  {
    id: 'carry', art: 'tool', days: 'Dec 22, 26',
    title: 'Hand carry versus check-in',
    body: 'Anything with a blade (shaving kit, multi-tool, nail file) goes in the check-in bag. Power banks, spare camera batteries, lenses, medicines, the headset and your documents stay in the cabin bag. Liquids in the cabin bag must be in containers of 100 ml or less.',
    items: ['Shaving Kit', 'Leatherman Multi-Purpose Tool', 'Eczema Cream (Elomet)'],
  },
  {
    id: 'bugs', art: 'repellent', days: 'Dec 23',
    title: 'Mosquitoes at dusk',
    body: 'The coconut forest, the duck farm and Hội An at lantern time are prime mosquito territory. Spray before 4 PM and again before dinner. Long sleeves help.',
    items: ['Mosquito Repellent (Spray / Cream)', 'Casual Shirts'],
  },
  {
    id: 'back', art: 'trashbag', days: 'Dec 26',
    title: 'Packing back on a late checkout',
    body: 'Pack the night before and keep only the day outfit and rain gear out. Wet swimwear, damp raincoat and muddy shoes go into a garbage bag last. Walk the room with the sweep list: the safe, bedside sockets and bathroom come first.',
    items: ['Garbage Bags', 'Garmin Watch Charger', 'Passport'],
  },
]

export const EXTRAS: ExtraSuggestion[] = [
  { id: 'body-sunscreen', name: 'Body sunscreen SPF 50+', art: 'sunscreen', trigger: 'uv', why: 'You only have face sunscreen in your list. Pack a 100 ml bottle for arms, legs and the neck.' },
  { id: 'poncho', name: 'Two or three disposable ponchos', art: 'raincoat', trigger: 'rain', why: 'Cheap, fold small and are easier than an umbrella in the Bà Nà queues and on the basket boat. Also sold at the park.' },
  { id: 'meds', name: 'Small medicine kit', art: 'cream', why: 'Paracetamol, antihistamine, oral rehydration salts, plasters and anti-diarrhoea tablets. It is easier than finding a pharmacy at night.' },
  { id: 'motion', name: 'Motion sickness tablets', art: 'cream', why: 'The 15 km mountain road to Bà Nà winds a lot. Take one before the drive if you are prone to it.' },
  { id: 'silica', name: 'Silica gel sachets and lens cloth', art: 'lens', why: 'Humidity and fogging are the main camera risk on this trip. Keep the sachets in the camera bag.' },
  { id: 'dongs', name: 'Small VND notes (10k to 50k)', art: 'cash', why: 'For the lantern, restrooms, basket boat tip and street food. Breaking a large note is hard.' },
  { id: 'scarf', name: 'Light scarf or sarong', art: 'towel', why: 'Covers shoulders or knees at pagodas in seconds, and doubles as a sun shield.' },
  { id: 'zip', name: 'Zip bags for chargers and cash', art: 'pouch', why: 'Keeps small items together and dry. Useful for the wet-bag routine on the return.' },
]

export const SWEEP: SweepSpot[] = [
  { id: 'safe', name: 'Room safe', hint: 'Passports, residence passes, spare cash and the watch.', art: 'passport' },
  { id: 'sockets', name: 'Every wall socket', hint: 'Bedside, desk and bathroom: watch, camera, phones, brush and adapters.', art: 'charger' },
  { id: 'bathroom', name: 'Bathroom shelf and hooks', hint: 'Toothbrush, razor, trimmers, perfume and the wet towel hooks.', art: 'toothbrush' },
  { id: 'bed', name: 'Under pillows and the bed', hint: 'Earphones, kindle, phone chargers and sleepwear.', art: 'pillow' },
  { id: 'closet', name: 'Wardrobe and hangers', hint: 'Jacket, jeans, shirts and the umbrella.', art: 'jacket' },
  { id: 'fridge', name: 'Mini fridge', hint: 'Eczema cream, medicines and snacks.', art: 'cream' },
  { id: 'pool', name: 'Pool, beach and balcony', hint: 'Sandals, flip flops, towels, goggles and the speaker.', art: 'flipflops' },
  { id: 'car', name: 'Car or Grab seat', hint: 'Cap, sunglasses, phone and day bag.', art: 'cap' },
]
