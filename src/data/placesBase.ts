import type { PlaceBase } from '@/types/trip'

export const BASE_PLACES: PlaceBase[] = [
  {
    id: 'marble-mountains',
    name: 'Marble Mountains',
    vietnameseName: 'Ngũ Hành Sơn',
    category: 'heritage',
    coords: [108.2636, 16.0029],
    area: 'Ngũ Hành Sơn · 9 km south of center',
    image: '/images/places/marble-mountains.jpg',
    imageCredit: 'Viethavvh · Wikimedia Commons (Public Domain)',
    tagline: 'Five sacred limestone & marble peaks riddled with sunlit cave shrines',
    summary:
      'Named after the five ancient elements—Kim (Metal), Mộc (Wood), Thủy (Water), Hỏa (Fire), and Thổ (Earth)—these dramatic karst outcrops rise sharply out of the coastal plain. Thủy Sơn is the largest and most visited peak, blending centuries-old Buddhist pagodas with cavernous grottoes.',
    history:
      'Revered by the Champa civilization long before Vietnamese settlement, the caves still preserve Cham sandstone carvings alongside 17th–19th century Nguyễn-dynasty pagodas. In 1825, Emperor Minh Mạng officially named the cluster Ngũ Hành Sơn and commissioned stone steps and royal plaques. During the Vietnam War, the cavernous interiors also served as a hidden field hospital.',
    bestTimeToVisit:
      '7:00 AM – 9:30 AM (coolest air, fewer tour buses, and dramatic angled sunbeams inside Huyền Không Cave between 9–11 AM).',
    suggestedDuration: '2 – 2.5 hours',
    iconsToSpot: [
      {
        title: 'Huyền Không Cave',
        detail: 'Cathedral-like cavern with an open ceiling oculus pouring dramatic shafts of daylight onto a giant carved Buddha.',
      },
      {
        title: 'Tam Thai Pagoda & Gate',
        detail: 'Built in 1630 and restored under Emperor Minh Mạng; features classic curved tiled roofs and imperial inscriptions.',
      },
      {
        title: 'Vọng Giang Đài Viewpoint',
        detail: 'Stone lookout terrace overlooking the other four marble peaks, Cổ Cò River, and Non Nước coast.',
      },
      {
        title: 'Âm Phủ (Hell) Cave',
        detail: 'Atmospheric lower cavern depicting Buddhist karma & underworld scenes with cool subterranean chambers.',
      },
      {
        title: 'Non Nước Stone Carving Village',
        detail: '400-year-old artisan workshops at the mountain base sculpting marble statues and reliefs.',
      },
    ],
    tips: [
      'Wear grippy walking shoes—marble steps can be polished and slick.',
      'Take the glass elevator up Gate 2 if skipping the steep climb, then walk down via Gate 1.',
    ],
  },
  {
    id: 'bana-hills',
    name: 'Bà Nà Hills & Golden Bridge',
    vietnameseName: 'Cầu Vàng · Bà Nà',
    category: 'landmark',
    coords: [107.9963, 15.9949],
    area: 'Hòa Vang · 35 km west (1,487 m elevation)',
    image: '/images/places/bana-hills.jpg',
    imageCredit: 'Deerpeter · Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'Giant stone hands cradling a golden skywalk reached by record-setting cable cars',
    summary:
      'Perched atop Núi Chúa Mountain nearly 1,500 meters above sea level, Bà Nà Hills pairs cool misty mountain air with its world-famous 150-meter Golden Bridge (Cầu Vàng), manicured hillside gardens, a hilltop pagoda, and a French-style mountain village.',
    history:
      'Originally discovered in 1901 by French Captain Debay as a cool summer hill station escaping Da Nang’s coastal heat, Bà Nà once held 200 villas, resorts, and an opera house before falling into ruin after 1945. Rebuilt starting in 2007 with one of the world’s longest single-wire cable car networks, its iconic Golden Bridge opened in June 2018 and instantly became a modern architectural symbol of Vietnam.',
    bestTimeToVisit:
      'First cable car at 7:30 AM – 8:30 AM for clear morning light and lighter crowds on the Golden Bridge; December often brings atmospheric mountain mist—bring a light jacket.',
    suggestedDuration: '5 – 6 hours (half to full day)',
    iconsToSpot: [
      {
        title: 'Golden Bridge (Cầu Vàng)',
        detail: '150 m gilded pedestrian arc held aloft by two weathered mossy stone hands overlooking the forest canopy.',
      },
      {
        title: 'Record-Breaking Cable Car Ascent',
        detail: '20-minute glide above primary rainforest and waterfalls with 1,368 m elevation gain.',
      },
      {
        title: 'Linh Ứng Pagoda (Bà Nà)',
        detail: '27-meter white Shakyamuni Buddha seated in the mist above the flower gardens.',
      },
      {
        title: 'Le Jardin D’Amour & Debay Wine Cellar',
        detail: 'Nine themed botanical terraces alongside the 1923 French tunnel cellar carved straight into granite.',
      },
      {
        title: 'French Village Square & Alpine Coaster',
        detail: 'Gothic-inspired cathedral plaza, street performers, and hillside gravity coaster.',
      },
    ],
    tips: [
      'Check live mountain weather before going up; mornings before 10 AM usually give the clearest views.',
      'Wear comfortable layers—temperatures at 1,487 m are 6–8°C cooler than downtown Da Nang.',
    ],
  },
  {
    id: 'linh-ung-son-tra',
    name: 'Sơn Trà Peninsula & Linh Ứng Pagoda',
    vietnameseName: 'Chùa Linh Ứng · Bán Đảo Sơn Trà',
    category: 'nature',
    coords: [108.277, 16.099],
    area: 'Sơn Trà Peninsula · 10 km northeast',
    image: '/images/places/linh-ung-son-tra.jpg',
    imageCredit: 'Alexkom000 · Wikimedia Commons (CC BY 4.0)',
    tagline: '67-meter Lady Buddha watching over the sea amid forested jungle headlands',
    summary:
      'Set on a curved hillside at Bãi Bụt overlooking the entire sweep of Da Nang Bay and Mỹ Khê Beach, Linh Ứng Pagoda anchors the wild Sơn Trà Nature Reserve—a lush jungle peninsula known locally as Monkey Mountain.',
    history:
      'Legend tells that during Emperor Minh Mạng’s reign (19th century), a Buddha statue washed ashore at Bãi Bụt, prompting locals to build a shrine that calmed rough seas for fishermen. Construction of the modern Linh Ứng complex began in 2004 and completed in 2010 with its monumental 67-meter Quan Thế Âm (Lady Buddha) statue—Da Nang’s third and largest "Linh Ứng" pagoda alongside Marble Mountains and Bà Nà.',
    bestTimeToVisit:
      '6:30 AM – 8:30 AM for serene morning chants and golden bay light, or 4:00 PM – 5:30 PM for sunset reflections across the city skyline.',
    suggestedDuration: '1.5 – 2 hours (2.5+ hours with peninsula loop)',
    iconsToSpot: [
      {
        title: '67m Quan Thế Âm (Lady Buddha)',
        detail: 'Tallest Bodhisattva statue in Vietnam; stands atop a 17 m lotus pedestal housing 12 interior levels.',
      },
      {
        title: '18 White Marble Arhat Statues',
        detail: 'Lining the main courtyard, each expressive sculpture embodies distinct human emotions and spiritual states.',
      },
      {
        title: 'Main Sanctuary & Bonsai Courtyard',
        detail: 'Traditional upturned dragon-ridge roof flanked by centuries-old sculpted banyan bonsai.',
      },
      {
        title: 'Red-Shanked Douc Langurs (Peninsula Road)',
        detail: 'Endangered, vibrantly colored primates often spotted in coastal trees further along Sơn Trà Reserve.',
      },
      {
        title: 'Bàn Cờ (Chessboard) Peak',
        detail: 'Optional scenic ridge detour where a stone deity statue sits beside a chessboard overlooking all of Da Nang.',
      },
    ],
    tips: [
      'Dress modestly (shoulders & knees covered) when entering the main prayer hall.',
      'Do not feed wild macaques along the peninsula road; keep bags zipped.',
    ],
  },
  {
    id: 'dragon-bridge',
    name: 'Dragon Bridge & Han Riverfront',
    vietnameseName: 'Cầu Rồng · Sông Hàn',
    category: 'landmark',
    coords: [108.2267, 16.0611],
    area: 'Central Han River · Hải Châu / Sơn Trà',
    image: '/images/places/dragon-bridge.jpg',
    imageCredit: 'Bùi Thụy Đào Nguyên · Wikimedia Commons (CC BY-SA 3.0)',
    tagline: '666-meter golden steel dragon breathing real fire and water over the Han River',
    summary:
      'Stretching six lanes across the Han River directly along the axis from Da Nang Airport to Mỹ Khê Beach, Dragon Bridge is the modern emblem of Da Nang’s transformation—surrounded by riverside promenades, Love Bridge, and night markets.',
    history:
      'Designed by Louis Berger Group and Ammann & Whitney in the likeness of a Lý-dynasty dragon (11th–13th century) flying toward the East Sea, construction began in 2009 and opened on March 29, 2013—marking the 38th anniversary of Da Nang’s liberation. Its 2,500+ LED lights shift colors nightly.',
    bestTimeToVisit:
      'Evening after 6:30 PM when LEDs illuminate the river. Fire & water show runs every Friday, Saturday, and Sunday at 9:00 PM sharp (plus major holidays).',
    suggestedDuration: '45 – 90 minutes (evening stroll)',
    iconsToSpot: [
      {
        title: '9:00 PM Fire & Water Show (Fri–Sun)',
        detail: 'Traffic halts briefly at the dragon head as it breathes bursts of flame followed by dramatic water jets.',
      },
      {
        title: 'Carp Turning Into Dragon Statue',
        detail: 'White marble sculpture on the eastern riverbank echoing Vietnam’s folklore of perseverance.',
      },
      {
        title: 'Love Lock Bridge (Cầu Tình Yêu)',
        detail: 'Heart-lantern pier right beside the dragon’s head—prime photo angle for the evening fire display.',
      },
      {
        title: 'Sơn Trà Night Market',
        detail: 'Bustling pedestrian street steps from the east end of the bridge for grilled skewers and souvenirs.',
      },
    ],
    tips: [
      'Your trip runs Tue Dec 22 – Sat Dec 26, so Fri Dec 25 evening at 9:00 PM is your prime window for the fire & water show!',
      'Stand near the eastern bank or Love Bridge for the clearest dragon-head angle without getting sprayed.',
    ],
  },
  {
    id: 'cham-museum',
    name: 'Museum of Cham Sculpture',
    vietnameseName: 'Bảo Tàng Điêu Khắc Chăm',
    category: 'heritage',
    coords: [108.2226, 16.0599],
    area: 'Hải Châu · Riverfront at Dragon Bridge foot',
    image: '/images/places/cham-museum.jpg',
    imageCredit: 'Wikimedia Commons (Public Domain)',
    tagline: 'World’s largest collection of 5th–15th century Hindu & Buddhist Champa stone art',
    summary:
      'Located right at the western foot of Dragon Bridge, this airy yellow colonial-era museum safeguards over 400 original terracotta and sandstone masterworks rescued from ancient Champa temple complexes across central Vietnam.',
    history:
      'French archaeologists from the École Française d’Extrême-Orient began gathering Cham relics at this site in 1902, opening the museum building (designed by architects Delaval and Auclair in Cham-inspired motifs) in 1919. The exhibits chronicle the Indianized Kingdom of Champa—which ruled Central Vietnam from the 2nd to 19th centuries and gave Da Nang its original Cham name, "Danak."',
    bestTimeToVisit:
      '8:00 AM – 10:30 AM or 2:00 PM – 4:00 PM (quiet shaded galleries, open 7:00 AM – 5:00 PM daily).',
    suggestedDuration: '1 – 1.5 hours',
    iconsToSpot: [
      {
        title: 'Mỹ Sơn E1 Pedestal & Shiva Lingas',
        detail: '7th-century carved altar depicting ascetics, musicians, and Hindu cosmology from the UNESCO Mỹ Sơn sanctuary.',
      },
      {
        title: 'Trà Kiệu Dancer & Apsara Pedestal',
        detail: '10th-century sandstone frieze famed for its fluid celestial dancers and mythical garudas.',
      },
      {
        title: 'Tara Bodhisattva (Đồng Dương Gallery)',
        detail: 'Rare bronze Champa masterpiece representing 9th-century Mahayana Buddhist influence.',
      },
      {
        title: 'Open-Air Frangipani Courtyard',
        detail: '1919 French-Cham pavilion architecture framed by red ixora blooms and temple lintels.',
      },
    ],
    tips: [
      'Pairs effortlessly with Dragon Bridge right outside the museum gate.',
      'Scan gallery QR codes or pick up the English audio guide for context on Hindu/Cham iconography.',
    ],
  },
  {
    id: 'my-khe-beach',
    name: 'Mỹ Khê Beach',
    vietnameseName: 'Bãi Biển Mỹ Khê',
    category: 'coastal',
    coords: [108.2464, 16.0703],
    area: 'Sơn Trà & Ngũ Hành Sơn Coastline',
    image: '/images/places/my-khe-beach.jpg',
    imageCredit: 'Ray in Manila · Wikimedia Commons (CC BY 2.0)',
    tagline: 'Sweeping palm-lined white sand promenade looking toward Lady Buddha',
    summary:
      'Stretching kilometers along Da Nang’s eastern shore with gentle turquoise waves and wide manicured boardwalks, Mỹ Khê is one of Southeast Asia’s most walkable urban beaches—framed by views of Sơn Trà Peninsula to the north.',
    history:
      'Known internationally as "China Beach" during the 1960s when it served as an R&R coastline, Mỹ Khê transformed in the 2000s into Da Nang’s signature resort and cafe boulevard. Forbes once named it among the world’s most attractive beaches for its clean sand, warm shallow shelf, and sunrise horizon.',
    bestTimeToVisit:
      '5:30 AM – 7:30 AM for golden sunrise, morning fishermen pulling round coracle boats (thúng chai), and calm coastal breezes; late afternoon 4:00 PM – 5:30 PM for beach walks.',
    suggestedDuration: '1 – 2 hours',
    iconsToSpot: [
      {
        title: 'East Sea Park & Sunrise Promenade',
        detail: 'Paved coastal walkway lined with coconut palms, cafés, and morning tai-chi groups.',
      },
      {
        title: 'Traditional Bamboo Coracles (Thúng Chai)',
        detail: 'Iconic round woven basket boats resting along the northern shoreline near Mân Thái.',
      },
      {
        title: 'Distant Lady Buddha Silhouette',
        detail: 'Clear view north toward Sơn Trà Peninsula’s gleaming white 67 m statue.',
      },
    ],
    tips: [
      'In December, ocean water can be brisk and surf choppy—ideal for walks, sunrise coffee, and beachfront lounging.',
      'Mân Thái fish market on the northern end comes alive right at dawn.',
    ],
  },
  {
    id: 'hoi-an',
    name: 'Hội An Ancient Town',
    vietnameseName: 'Phố Cổ Hội An',
    category: 'heritage',
    coords: [108.326, 15.8772],
    area: 'Quảng Nam · 30 km south (~45 min drive)',
    image: '/images/places/hoi-an.jpg',
    imageCredit: 'Chainwit · Wikimedia Commons (CC BY 4.0)',
    tagline: 'UNESCO 15th–19th century lantern-lit port blending Vietnamese, Chinese & Japanese heritage',
    summary:
      'An extraordinarily preserved historic trading port along the Thu Bồn River, Hội An’s pedestrian-friendly lanes glow with mustard-yellow merchant shophouses, wooden assembly halls, tailor ateliers, and hundreds of silk lanterns at dusk.',
    history:
      'Flourishing from the 15th to 19th centuries as "Faifo," Hội An was one of Southeast Asia’s premier maritime crossroads where Japanese, Chinese, Dutch, and Indian merchants traded silk, ceramics, and spices. When silt gradually blocked the river estuary in the late 19th century, shipping shifted north to Da Nang—leaving Hội An untouched by modern industrialization and earning UNESCO World Heritage status in 1999.',
    bestTimeToVisit:
      '3:00 PM – 8:30 PM: arrive in warm afternoon light to tour heritage houses before sunset, then stay as silk lanterns illuminate the Thu Bồn River after 5:30 PM.',
    suggestedDuration: '4 – 5 hours (late afternoon into evening)',
    iconsToSpot: [
      {
        title: 'Japanese Covered Bridge (Chùa Cầu)',
        detail: 'Built in the 1590s–early 1600s by Japanese merchants; features guardian monkey & dog statues and a small interior shrine (newly restored in 2024).',
      },
      {
        title: 'Phúc Kiến (Fujian) Assembly Hall',
        detail: 'Ornate 1690s guild hall dedicated to Mazu, goddess of the sea, with dramatic incense coils and dragon gates.',
      },
      {
        title: 'Tấn Ký Old House',
        detail: '200-year-old merchant residence blending Vietnamese, Japanese, and Chinese carpentry without a single iron nail.',
      },
      {
        title: 'Thu Bồn River Lantern Boats',
        detail: 'Wooden sampans drifting beneath the An Hội bridge carrying glowing paper flower lanterns.',
      },
      {
        title: 'Precious Heritage Art Gallery Museum',
        detail: 'Free museum by photographer Réhahn showcasing traditional costumes and portraits of Vietnam’s 54 ethnic groups.',
      },
    ],
    tips: [
      'Easily combined with Marble Mountains on the drive south from Da Nang.',
      'Sample Hoi An’s distinct local specialties: Cao Lầu noodles, White Rose dumplings, and Banh Mi Phuong/Madam Khanh.',
    ],
  },
  {
    id: 'da-nang-cathedral',
    name: 'Da Nang Cathedral (Pink Church)',
    vietnameseName: 'Nhà Thờ Con Gà',
    category: 'heritage',
    coords: [108.2232, 16.0667],
    area: 'Hải Châu · 156 Trần Phú',
    image: '/images/places/da-nang-cathedral.jpg',
    imageCredit: 'Christophe95 · Wikimedia Commons (CC BY-SA 4.0)',
    tagline: 'A salmon-pink French Gothic church topped by a weathercock',
    summary:
      'The Catholic cathedral of Da Nang sits on Trần Phú street, a short walk from the Hàn Market. Its pink stucco, pointed arches and slim bell tower make it the city\u2019s most photographed colonial building.',
    history: '',
    bestTimeToVisit: '',
    suggestedDuration: '20 – 30 minutes',
    iconsToSpot: [
      { title: 'Copper rooster weathervane', detail: 'The bird on the bell tower gave the church its local nickname, Nhà Thờ Con Gà.' },
      { title: 'Pink Gothic facade', detail: 'Pointed arches, rose windows and decorative stucco, all in salmon pink.' },
      { title: 'Our Lady of Lourdes grotto', detail: 'A quiet stone replica of the Lourdes grotto behind the church, open to visitors.' },
    ],
    tips: [],
  },
  {
    id: 'han-market',
    name: 'Hàn Market',
    vietnameseName: 'Chợ Hàn',
    category: 'heritage',
    coords: [108.2242, 16.0682],
    area: 'Hải Châu · 119 Trần Phú',
    image: '/images/places/han-market.jpg',
    imageCredit: 'Dragfyre · Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'The central market for coffee beans, dried fruit, fabric and street snacks',
    summary:
      'A multi-level indoor market a few steps from the Han River. The ground floor is food, dried goods and coffee; the upper floors sell fabric, clothes and tailoring.',
    history: '',
    bestTimeToVisit: '',
    suggestedDuration: '45 – 75 minutes',
    iconsToSpot: [
      { title: 'Coffee stalls', detail: 'Roasted Central Highlands beans, ground to order, make an easy souvenir.' },
      { title: 'Dried fruit and sesame brittle', detail: 'Dried mango, cashews and bánh khô mè are the classic take-home snacks.' },
      { title: 'Fabric and tailoring floor', detail: 'Upstairs stalls cut and stitch áo dài and shirts to measure.' },
    ],
    tips: [],
  },
  {
    id: 'hai-van-pass',
    name: 'Hải Vân Pass (Sea Cloud Pass)',
    vietnameseName: 'Đèo Hải Vân · Hải Vân Quan',
    category: 'nature',
    coords: [108.1308, 16.1875],
    area: 'North Da Nang / Thừa Thiên-Huế Border · 28 km north',
    image: '/images/places/hai-van-pass.jpg',
    imageCredit: 'Vyacheslav Argenberg · Wikimedia Commons (CC BY 4.0)',
    tagline: 'Dramatic 21 km coastal mountain pass topped by an 1826 imperial stone gate',
    summary:
      'Snaking 496 meters above the sea along a lush spur of the Annamite Range, Hải Vân Pass separates Da Nang Bay from Lăng Cô Lagoon—famously celebrated for sweeping ocean switchbacks and cloud-wrapped mountain ridges.',
    history:
      'For centuries a formidable natural border between the northern Đại Việt kingdom and the southern Champa realm, the summit holds the brick-and-stone Hải Vân Quan gate built in 1826 under Nguyễn Emperor Minh Mạng, inscribed "Thiên Hạ Đệ Nhất Hùng Quan" ("The Most Marvelous Wonder Under Heaven"). Restored recently and reopened to visitors, it sits beside 19th–20th century defensive bunkers.',
    bestTimeToVisit:
      '8:00 AM – 11:00 AM on a clear morning when clouds lift above Da Nang Bay (optional half-day excursion if weather is sunny).',
    suggestedDuration: '2 – 3 hours round-trip by car/driver',
    iconsToSpot: [
      {
        title: 'Hải Vân Quan Imperial Gate (1826)',
        detail: 'Restored Nguyễn-dynasty fortress archway bridging the Huế–Da Nang border ridge.',
      },
      {
        title: 'Da Nang Bay Southward Panorama',
        detail: 'Sweeping curve of coastline looking all the way back to Sơn Trà Peninsula.',
      },
      {
        title: 'Lăng Cô Lagoon & Railway Curves',
        detail: 'Turquoise lagoon and the coastal North–South railway line hugging the cliffs below.',
      },
    ],
    tips: [
      'Keep this as an optional clear-weather scenic add-on—in low December cloud cover, visibility at the summit drops quickly.',
    ],
  },
  {
    id: 'dad-airport',
    name: 'Da Nang International Airport',
    vietnameseName: 'Sân Bay Quốc Tế Đà Nẵng (DAD)',
    category: 'transit',
    coords: [108.1994, 16.0439],
    area: 'Hải Châu · Central City',
    image: '/images/places/dad-airport.jpg',
    imageCredit: 'Gary Todd · Wikimedia Commons (CC0)',
    tagline: 'Scoot TR518 arrival (Dec 22 · 4:50 PM) & TR519 departure (Dec 26 · 5:55 PM)',
    summary:
      'Unusually close to the city center—just 3 km from Han River and ~15 minutes from Mỹ Khê Beach—making arrivals and departures quick and stress-free.',
    history:
      'Originally opened in the 1930s during the French colonial era as Tourane Airfield, Da Nang Airport expanded into Vietnam’s third-busiest aviation gateway with a dedicated modern International Terminal (T2) opened in 2017.',
    bestTimeToVisit:
      'Arrival: Dec 22 at 4:50 PM (TR518). Departure check-in: Arrive by ~3:30 PM on Dec 26 for TR519 (5:55 PM departure).',
    suggestedDuration: '15 min transfer to/from hotel',
    iconsToSpot: [
      {
        title: 'Terminal T2 (International Arrivals & Departures)',
        detail: 'Modern curved-wing international terminal; SIM card & ATM kiosks just outside customs.',
      },
      {
        title: 'Instant City Proximity',
        detail: 'Grab cars take ~10–15 min straight across Dragon Bridge to coastal hotels.',
      },
    ],
    tips: [
      'Use Grab app or official airport taxi counter right outside Terminal T2 arrivals.',
      'On Dec 26, allow ~2 hours 15 min pre-flight at DAD for smooth bag drop & immigration.',
    ],
  },
  {
    id: 'duck-stop-hoi-an',
    name: 'Duck Stop Hội An',
    vietnameseName: 'Trại Vịt An Mỹ',
    category: 'nature',
    coords: [108.3532, 15.8955],
    area: 'An Mỹ village · Hội An Đông ward',
    image: '/images/places/duck-stop-hoi-an.svg',
    imageCredit: 'Illustration (no free photo found)',
    tagline: 'Lead a flock of ducks through the rice fields',
    summary:
      'A small working duck farm in the An Mỹ rice fields, about 5 to 6 km east of Hội An old town. You walk with a guide, herd the flock, feed ducklings and try the famous duck foot massage.',
    history: '',
    bestTimeToVisit: '',
    suggestedDuration: '45 – 60 minutes',
    iconsToSpot: [
      { title: 'Duck leading', detail: 'You get a stick and a guide, and the flock follows you through the paddies.' },
      { title: 'Duck foot massage', detail: 'Feed is scattered around your feet and dozens of ducks nibble at once.' },
      { title: 'Ducklings and water buffalo', detail: 'The visit also includes baby ducks and a buffalo you can meet.' },
    ],
    tips: [],
  },
  {
    id: 'bay-mau-coconut-forest',
    name: 'Bảy Mẫu Coconut Forest',
    vietnameseName: 'Rừng Dừa Bảy Mẫu · Cẩm Thanh',
    category: 'nature',
    coords: [108.3737, 15.8745],
    area: 'Cẩm Thanh village · Hội An Đông ward',
    image: '/images/places/bay-mau-coconut-forest.jpg',
    imageCredit: 'Basket boat on a Vietnamese river (illustrative) · Peter van der Sluijs · Wikimedia Commons (CC BY-SA 3.0)',
    tagline: 'Round basket boats through a nipa palm forest',
    summary:
      'A maze of canals under nipa (water coconut) palms in Cẩm Thanh village, about 3 to 5 km east of Hội An old town. Local rowers paddle round bamboo basket boats and put on a spinning show.',
    history: '',
    bestTimeToVisit: '',
    suggestedDuration: '60 – 75 minutes',
    iconsToSpot: [
      { title: 'Basket boat (thúng) ride', detail: 'Round woven bamboo boats, still used by fishermen along the coast.' },
      { title: 'Boat spinning show', detail: 'Rowers whirl the basket on the water to music; it is optional and may cost extra.' },
      { title: 'Crab fishing', detail: 'Some boats stop so you can try catching crabs the local way.' },
    ],
    tips: [],
  },
]

