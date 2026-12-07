export type MenuCategory = 'coffee' | 'tea' | 'yemeni-pastry' | 'savory' | 'dessert';

export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  category: MenuCategory;
  price: number;
  description: string;
  notes: string[];
  originLabel: string;
  image: string;
  imageAlt: string;
  signature?: boolean;
  icedAvailable?: boolean;
  lowOrNoCaffeine?: boolean;
  dietaryFriendly?: boolean;
  caffeineLabel: string;
  defaultMilk?: MilkId;
  defaultSpice?: SpiceId;
  defaultSweetness?: SweetnessId;
  defaultTemp?: TempId;
  supportsDallah?: boolean;
  servedChilled?: boolean;
}

export type SizeId = '12oz' | '16oz' | 'dallah';
export type TempId = 'hot' | 'iced';
export type SpiceId = 'light' | 'traditional' | 'extra';
export type SweetnessId = 'unsweetened' | 'light' | 'house';
export type MilkId = 'whole' | 'evaporated' | 'oat' | 'almond' | 'none';
export type PastryWarmingId = 'warmed' | 'room-temp';

export interface DrinkCustomization {
  size: SizeId;
  temperature: TempId;
  spice: SpiceId;
  sweetness: SweetnessId;
  milk: MilkId;
  warming?: PastryWarmingId;
  note: string;
}

export interface CartLineItem {
  lineId: string;
  itemId: string;
  name: string;
  category: MenuCategory;
  image: string;
  unitPrice: number;
  quantity: number;
  summary: string;
  customization: DrinkCustomization;
}

export interface PickupOrder {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  pickupSlot: string;
  placedAt: string;
  items: CartLineItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export interface HarazOriginChapter {
  id: string;
  stepNumber: string;
  title: string;
  region: string;
  elevation: string;
  headline: string;
  description: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  sensoryNote: string;
}

export interface TraditionalBrew {
  id: string;
  name: string;
  arabicTranslit: string;
  roastOrBase: string;
  brewTemp: string;
  steepTime: string;
  description: string;
  spiceProfile: {
    cardamom: number;
    ginger: number;
    cinnamonClove: number;
    bodyRichness: number;
  };
  ritualSteps: string[];
  pairingRecommendation: string;
}

export interface BaristaPairing {
  id: string;
  moodLabel: string;
  title: string;
  reason: string;
  drinkId: string;
  foodId: string;
}

export interface CafeAmenity {
  label: string;
  detail: string;
}

export const CAFE_AMENITIES: CafeAmenity[] = [
  {
    label: 'Indoor Lounge & Outdoor Patio',
    detail: 'Plush Sanaa-inspired couches inside plus open-air MacArthur Blvd patio seating.',
  },
  {
    label: 'Free Wi-Fi & Study Tables',
    detail: 'Quiet, welcoming workspace favored by students and remote workers into the evening.',
  },
  {
    label: 'Vegan & Gluten-Free Friendly',
    detail: 'Oat and almond milk, Vegan Lime Mango Cake, Vegan Tiramisu, and GF Carmelo Cake.',
  },
  {
    label: 'Neighborhood Parking & Transit',
    detail: 'Street parking along MacArthur Blvd and Fruitvale Ave with nearby AC Transit stops.',
  },
];

export const BARISTA_PAIRINGS: BaristaPairing[] = [
  {
    id: 'first-timer',
    moodLabel: 'First-Timer Classic',
    title: 'Mofawar + Khaliat Alnahl',
    reason:
      'Our staff’s #1 recommendation for first visits: cardamom-spiced medium-roast Haraz coffee alongside warm honey-glazed cream cheese rolls.',
    drinkId: 'mufawar',
    foodId: 'khaliat-alnahl',
  },
  {
    id: 'spiced-creamy',
    moodLabel: 'Spiced & Creamy',
    title: 'Adeni Chai + Sabaya',
    reason:
      'Slow-simmered cardamom, clove, and nutmeg milk tea paired with flaky, butter-layered Yemeni honey pastry.',
    drinkId: 'adeni-chai',
    foodId: 'sabaya',
  },
  {
    id: 'savory-break',
    moodLabel: 'Savory Study Break',
    title: 'Mohka House Latte + Spinach Cheese Fatayer',
    reason:
      'Our signature spiced espresso latte balanced with a warm, crisp-baked savory spinach and cheese pocket.',
    drinkId: 'mohka-house-latte',
    foodId: 'spinach-cheese-fatayer',
  },
  {
    id: 'evening-vegan',
    moodLabel: 'Evening & Plant-Based',
    title: 'Qishr + Vegan Lime Mango Cake',
    reason:
      'Naturally low-caffeine spiced coffee husk tea paired with our guest-favorite bright, plant-based lime mango cake.',
    drinkId: 'traditional-qishr',
    foodId: 'vegan-lime-mango-cake',
  },
];

export const CAFE_INFO = {
  name: 'Mohka House',
  tagline: 'Yemeni Coffee, Tea & Bakery',
  addressLine1: '2139 MacArthur Blvd',
  crossStreet: 'at Fruitvale Ave',
  neighborhood: 'Dimond District',
  cityStateZip: 'Oakland, CA 94602',
  fullAddress: '2139 MacArthur Blvd, Oakland, CA 94602',
  phone: '(510) 479-3217',
  phoneHref: 'tel:+15104793217',
  rating: '4.9 / 5',
  ratingLabel: '4.9 ★ Rated on Google',
  coordinates: {
    lat: 37.8003191,
    lng: -122.2164845,
  },
  founder: 'Hamza Ghalid',
  muralArtist: 'Robin Gibson',
  opened: 'July 2023',
  hoursSummary: 'Daily · 8:00 AM – 9:30 PM',
  hoursSchedule: [
    { days: 'Monday – Thursday', hours: '8:00 AM – 9:30 PM' },
    { days: 'Friday – Saturday', hours: '8:00 AM – 9:30 PM' },
    { days: 'Sunday', hours: '8:30 AM – 9:30 PM' },
  ],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Mohka+House+2139+MacArthur+Blvd+Oakland+CA+94602',
  shareLink: 'https://share.google/4XGY49vLxXjkMVSt0',
  menuReferenceUrl: 'https://mohkahouse.restaurants-us.com/menu',
};

export const GENERATED_IMAGES = {
  logo: '/src/assets/images/mohka_house_logo.jpg',
  heroPour: '/src/assets/images/hero_mohka_pour_1796460846448.jpg',
  mufawar: '/src/assets/images/menu_mufawar_coffee_1796460847493.jpg',
  icedCaramel: '/src/assets/images/menu_iced_caramel_espresso_1796625844146.jpg',
  adeniChai: '/src/assets/images/menu_adeni_chai_1796460847763.jpg',
  qishrGinger: '/src/assets/images/menu_qishr_ginger_brew_1796625846155.jpg',
  hotChocolate: '/src/assets/images/menu_hot_chocolate_1796627497468.jpg',
  khaliatNahal: '/src/assets/images/menu_khaliat_nahal_1796460849493.jpg',
  sabayaHoney: '/src/assets/images/menu_sabaya_honey_1796625847330.jpg',
  burmaPistachio: '/src/assets/images/menu_burma_pistachio_1796627496422.jpg',
  leekParmesan: '/src/assets/images/menu_leek_parmesan_pastry_1796627497519.jpg',
  baklavaAssortment: '/src/assets/images/menu_baklava_assortment_1796625847401.jpg',
  shobiyetBaklava: '/src/assets/images/menu_shobiyet_baklava_1796627492579.jpg',
  balloriyaPistachio: '/src/assets/images/menu_balloriya_pistachio_1796627494952.jpg',
  miniBaklava: '/src/assets/images/menu_mini_baklava_1796627495538.jpg',
  fatayerQuiche: '/src/assets/images/menu_fatayer_quiche_1796462276491.jpg',
  tartsTiramisu: '/src/assets/images/menu_tarts_tiramisu_1796462276561.jpg',
  tropicalCitrusCakes: '/src/assets/images/menu_tropical_citrus_cakes_1796625848882.jpg',
  chocolateVelvetCakes: '/src/assets/images/menu_chocolate_velvet_cakes_1796625849709.jpg',
  sanaaLounge: '/src/assets/images/story_sanaa_lounge_1796460850573.jpg',
};

export function isFoodCategory(category: MenuCategory): boolean {
  return category === 'yemeni-pastry' || category === 'savory' || category === 'dessert';
}

export const DRINK_SIZES: { id: SizeId; label: string; detail: string; priceDelta: number }[] = [
  { id: '12oz', label: '12 oz Cup', detail: 'Single serve', priceDelta: 0 },
  { id: '16oz', label: '16 oz Cup', detail: 'Generous pour', priceDelta: 1.0 },
  { id: 'dallah', label: 'Dallah Pot', detail: 'Serves 2–3', priceDelta: 6.5 },
];

export const SPICE_LEVELS: { id: SpiceId; label: string; detail: string }[] = [
  { id: 'light', label: 'Light Spice', detail: 'Delicate aroma' },
  { id: 'traditional', label: 'Traditional', detail: 'House Yemeni balance' },
  { id: 'extra', label: 'Extra Spiced', detail: 'Bold cardamom & warmth' },
];

export const SWEETNESS_LEVELS: { id: SweetnessId; label: string }[] = [
  { id: 'unsweetened', label: 'Unsweetened' },
  { id: 'light', label: 'Lightly Sweet' },
  { id: 'house', label: 'House Sweet' },
];

export const MILK_OPTIONS: { id: MilkId; label: string; priceDelta: number }[] = [
  { id: 'whole', label: 'Whole Milk', priceDelta: 0 },
  { id: 'evaporated', label: 'Evaporated Cream', priceDelta: 0.5 },
  { id: 'oat', label: 'Oat Milk', priceDelta: 0.75 },
  { id: 'almond', label: 'Almond Milk', priceDelta: 0.75 },
  { id: 'none', label: 'Black / No Milk', priceDelta: 0 },
];

export const PASTRY_WARMING_OPTIONS: { id: PastryWarmingId; label: string; detail: string }[] = [
  { id: 'warmed', label: 'Warmed to Order', detail: 'Served warm from the oven' },
  { id: 'room-temp', label: 'Room Temperature', detail: 'Ready to pack and travel' },
];

export const PICKUP_SLOTS: string[] = [
  'Ready ASAP (~15 min)',
  'Today · 4:30 PM',
  'Today · 6:00 PM',
  'Today · 7:30 PM',
  'Today · 8:45 PM (Late Evening)',
];

export const MENU_ITEMS: MenuItem[] = [
  // ── YEMENI COFFEE & ESPRESSO ──
  {
    id: 'mohka-house-latte',
    name: 'Mohka House Latte',
    subtitle: 'Signature Yemeni Spiced Espresso',
    category: 'coffee',
    price: 6.8,
    description:
      'Our house special double Haraz espresso folded with velvety steamed milk, aromatic green cardamom, and warm Yemeni spice notes.',
    notes: ['Haraz Espresso', 'House Spice Blend', 'Velvety Milk'],
    originLabel: 'House Special',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Warm Mohka House signature spiced latte with golden crema on sandstone',
    signature: true,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'whole',
    defaultSpice: 'traditional',
    defaultSweetness: 'house',
    supportsDallah: false,
  },
  {
    id: 'mufawar',
    name: 'Mofawar',
    subtitle: 'Traditional Yemeni Spiced Coffee',
    category: 'coffee',
    price: 6.8,
    description:
      'Medium-roast Haraz mountain beans slow-brewed with freshly ground green cardamom and finished with rich cream for an earthy, chocolatey finish.',
    notes: ['Haraz Medium Roast', 'Green Cardamom', 'Creamy Finish'],
    originLabel: 'Haraz Mountains',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Steaming ceramic cup of Yemeni Mofawar coffee beside cardamom pods and a date',
    signature: true,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Full Caffeine',
    defaultMilk: 'evaporated',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'jubani',
    name: 'Jubani',
    subtitle: 'Coffee, Husk & Ginger Brew',
    category: 'coffee',
    price: 7.0,
    description:
      'A classic highland recipe uniting lightly roasted Haraz coffee, sun-dried coffee husks, fresh ginger, cardamom, and warm cinnamon bark.',
    notes: ['Haraz Light Roast', 'Coffee Husk', 'Ginger & Cinnamon'],
    originLabel: 'Highland Blend',
    image: GENERATED_IMAGES.heroPour,
    imageAlt: 'Brass dallah pouring steaming spiced Yemeni Jubani coffee into a finjan cup',
    signature: true,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Moderate Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'sanaani-coffee',
    name: "Sana'ani",
    subtitle: 'Medium-Roast Cardamom Coffee',
    category: 'coffee',
    price: 6.8,
    description:
      'Medium-roasted Haraz Yemeni coffee brewed traditional style with fragrant crushed green cardamom pods and an earthy cocoa aftertaste.',
    notes: ['Medium Roast', 'Crushed Cardamom', 'Earthy & Aromatic'],
    originLabel: 'Old Sanaa Tradition',
    image: GENERATED_IMAGES.heroPour,
    imageAlt: "Traditional Yemeni Sana'ani coffee poured steaming from a hammered brass dallah",
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Full Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'traditional',
    defaultSweetness: 'unsweetened',
    supportsDallah: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    subtitle: 'Haraz Espresso & Micro-Foam',
    category: 'coffee',
    price: 6.25,
    description:
      'Balanced double shot of high-altitude Yemeni espresso layered beneath dense, silky steamed milk micro-foam.',
    notes: ['Haraz Espresso', 'Steamed Micro-Foam', 'Cocoa Undertones'],
    originLabel: 'Espresso Bar',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Classic Haraz espresso cappuccino with velvety micro-foam',
    signature: false,
    icedAvailable: false,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'whole',
    defaultSpice: 'light',
    defaultSweetness: 'unsweetened',
    supportsDallah: false,
  },
  {
    id: 'classic-latte',
    name: 'Classic Latte',
    subtitle: 'Hot or Iced Haraz Espresso Latte',
    category: 'coffee',
    price: 7.5,
    description:
      'Smooth double shot of Mohka House espresso paired with your choice of whole, oat, or almond milk, served hot or over ice.',
    notes: ['Double Espresso', 'Choice of Milk', 'Hot or Iced'],
    originLabel: 'Espresso Bar',
    image: GENERATED_IMAGES.icedCaramel,
    imageAlt: 'Tall clear fluted glass of layered Haraz espresso and cold velvety milk over ice',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'whole',
    defaultSpice: 'light',
    defaultSweetness: 'unsweetened',
    supportsDallah: false,
  },
  {
    id: 'iced-caramel-macchiato',
    name: 'Iced Caramel Macchiato',
    subtitle: 'Layered Cold Espresso & Caramel',
    category: 'coffee',
    price: 7.5,
    description:
      'Chilled milk poured over ice, marked with rich Haraz espresso shots and finished with golden caramel drizzle.',
    notes: ['Haraz Espresso', 'Rich Caramel', 'Served Over Ice'],
    originLabel: 'Iced Specialty',
    image: GENERATED_IMAGES.icedCaramel,
    imageAlt: 'Iced caramel macchiato in a tall fluted glass with swirling Haraz espresso and glossy golden caramel drizzle',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'whole',
    defaultSpice: 'light',
    defaultSweetness: 'house',
    defaultTemp: 'iced',
    supportsDallah: false,
  },
  {
    id: 'yemeni-brewed-coffee',
    name: 'Yemeni Brewed House Coffee',
    subtitle: 'Fresh Haraz Single-Origin Drip',
    category: 'coffee',
    price: 4.75,
    description:
      'Freshly brewed high-altitude Yemeni Haraz coffee offering a rich, balanced, earthy cup with subtle cocoa notes.',
    notes: ['Single-Origin Haraz', 'Balanced Body', 'Cocoa Finish'],
    originLabel: 'House Brew',
    image: GENERATED_IMAGES.heroPour,
    imageAlt: 'Freshly brewed Yemeni single-origin house coffee in ceramic cup',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Full Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'light',
    defaultSweetness: 'unsweetened',
    supportsDallah: false,
  },
  {
    id: 'americano',
    name: 'Americano',
    subtitle: 'Double Haraz Espresso & Water',
    category: 'coffee',
    price: 5.25,
    description:
      'Bold double shot of Mohka House espresso lengthened with hot or chilled filtered water for clean Haraz clarity.',
    notes: ['Double Espresso', 'Crisp Finish', 'Hot or Iced'],
    originLabel: 'Espresso Bar',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Rich Haraz espresso Americano served hot with golden crema',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'none',
    defaultSpice: 'light',
    defaultSweetness: 'unsweetened',
    supportsDallah: false,
  },

  // ── SPICED TEAS & WARM DRINKS ──
  {
    id: 'adeni-chai',
    name: 'Adeni Chai',
    subtitle: 'Spiced Yemeni Black Tea & Cream',
    category: 'tea',
    price: 6.8,
    description:
      'Traditional Yemeni black tea slow-simmered with whole cardamom pods, cloves, nutmeg, cinnamon, evaporated milk, and honey or sugar.',
    notes: ['Black Tea', 'Cardamom & Nutmeg', 'Evaporated Milk'],
    originLabel: 'Coastal Classic',
    image: GENERATED_IMAGES.adeniChai,
    imageAlt: 'Steaming ribbed glass of caramel-colored spiced Yemeni Adeni chai on brass coaster',
    signature: true,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Black Tea',
    defaultMilk: 'evaporated',
    defaultSpice: 'traditional',
    defaultSweetness: 'house',
    supportsDallah: true,
  },
  {
    id: 'traditional-qishr',
    name: 'Qishr',
    subtitle: 'Spiced Coffee Cherry Husk Tea',
    category: 'tea',
    price: 6.8,
    description:
      'A soothing, naturally low-caffeine evening favorite brewed from sun-dried Yemeni coffee cherry husks simmered with ginger and cinnamon.',
    notes: ['Coffee Cherry Husk', 'Fresh Ginger', 'Sweet Cinnamon'],
    originLabel: 'Evening Favorite',
    image: GENERATED_IMAGES.qishrGinger,
    imageAlt: 'Steaming stoneware cup of amber Yemeni Qishr coffee-husk tea surrounded by dried coffee cherry husks, sliced ginger root, cinnamon, and green cardamom pods',
    signature: true,
    icedAvailable: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Low Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'ginger-milk',
    name: 'Ginger Milk',
    subtitle: 'Warm Spiced Ginger Infusion',
    category: 'tea',
    price: 6.8,
    description:
      'Steaming, velvety milk simmered gently with freshly grated ginger root, green cardamom, and a touch of honey for late-night comfort.',
    notes: ['Fresh Ginger', 'Warm Cardamom', 'Caffeine-Free'],
    originLabel: 'House Comfort',
    image: GENERATED_IMAGES.qishrGinger,
    imageAlt: 'Warm spiced ginger infusion served beside fresh sliced ginger root, green cardamom pods, and cinnamon bark',
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Caffeine-Free',
    defaultMilk: 'whole',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    subtitle: 'Rich Velvety Cocoa',
    category: 'tea',
    price: 6.0,
    description:
      'Deep, creamy hot chocolate steamed to order—available classic or lightly dusted with warm cardamom and cinnamon.',
    notes: ['Rich Cocoa', 'Steamed Milk', 'Optional Cardamom'],
    originLabel: 'Warm Classic',
    image: GENERATED_IMAGES.hotChocolate,
    imageAlt: 'Steaming charcoal stoneware mug of rich velvety hot chocolate dusted with cocoa and cinnamon beside green cardamom pods, a cinnamon stick, and dark chocolate shards',
    signature: false,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Low Caffeine',
    defaultMilk: 'whole',
    defaultSpice: 'light',
    defaultSweetness: 'house',
    supportsDallah: false,
  },

  // ── YEMENI BAKED GOODS & PASTRIES ──
  {
    id: 'khaliat-alnahl',
    name: 'Khaliat Alnahl (Honey Bread)',
    subtitle: 'Yemeni Honeycomb Pull-Apart Rolls',
    category: 'yemeni-pastry',
    price: 6.8,
    description:
      'Fluffy, pull-apart buttery rolls stuffed with soft cream cheese, brushed with golden honey, and sprinkled with toasted sesame seeds.',
    notes: ['Soft Cream Cheese', 'Blossom Honey', 'Toasted Sesame'],
    originLabel: 'Yemeni Bakery',
    image: GENERATED_IMAGES.khaliatNahal,
    imageAlt: 'Golden Khaliat Alnahl Yemeni honeycomb pull-apart bread glazed in honey and sesame',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Baked Daily',
  },
  {
    id: 'sabaya',
    name: 'Sabaya',
    subtitle: 'Layered Yemeni Honey Pastry',
    category: 'yemeni-pastry',
    price: 6.8,
    description:
      "Yemen's beloved celebratory pastry crafted from whisper-thin, golden-brown dough layers brushed with Yemeni butter, honey, and sesame seeds.",
    notes: ['Thin Golden Layers', 'Yemeni Butter', 'Honey & Sesame'],
    originLabel: 'Yemeni Classic',
    image: GENERATED_IMAGES.sabayaHoney,
    imageAlt: 'Authentic round multi-layered golden Yemeni Sabaya flatbread sliced into wedges, brushed with butter, glazed with honey, and topped with white and black sesame seeds',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Baked Daily',
  },
  {
    id: 'burma-pistachio',
    name: 'Burma with Pistachio',
    subtitle: 'Crisp Shredded Pastry & Pistachios',
    category: 'yemeni-pastry',
    price: 6.8,
    description:
      'Delicate, crisp golden kataifi pastry rolled tightly around whole roasted green pistachios and kissed with aromatic blossom syrup.',
    notes: ['Whole Pistachios', 'Crisp Kataifi', 'Light Honey Syrup'],
    originLabel: 'Yemeni Patisserie',
    image: GENERATED_IMAGES.burmaPistachio,
    imageAlt: 'Crisp rolled golden shredded kataifi Burma cylinders sliced diagonally to reveal whole roasted green pistachios on a stoneware plate',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'House Sweet',
  },
  {
    id: 'leek-parmesan-pastry',
    name: 'Leek Parmesan Pastry',
    subtitle: 'Flaky Savory Herb Turnover',
    category: 'yemeni-pastry',
    price: 6.2,
    description:
      'Buttery golden pastry folded around tender caramelized leeks and aged nutty Parmesan cheese.',
    notes: ['Caramelized Leeks', 'Aged Parmesan', 'Flaky Crust'],
    originLabel: 'Bakery Case',
    image: GENERATED_IMAGES.leekParmesan,
    imageAlt: 'Flaky golden puff-pastry turnovers filled with caramelized green leeks, melted aged Parmesan cheese, cracked black pepper, and fresh thyme',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Savory Bake',
  },
  {
    id: 'baklava',
    name: 'Traditional Baklava',
    subtitle: 'Layered Phyllo & Roasted Nuts',
    category: 'yemeni-pastry',
    price: 6.0,
    description:
      'Crisp, paper-thin layers of golden phyllo filled with finely chopped roasted nuts and lightly sweetened with fragrant syrup.',
    notes: ['Crisp Phyllo', 'Roasted Nuts', 'Blossom Syrup'],
    originLabel: 'Baklava Case',
    image: GENERATED_IMAGES.baklavaAssortment,
    imageAlt: 'Crisp layered walnut phyllo baklava dusted with green pistachios on a stoneware platter',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'House Sweet',
  },
  {
    id: 'shobiyet-baklava',
    name: 'Shobiyet Baklava',
    subtitle: 'Cream-Filled Flaky Phyllo Triangle',
    category: 'yemeni-pastry',
    price: 3.0,
    description:
      'Delicate, crisp triangular puff pastry baked golden around velvety sweet cream and finished with crushed green pistachios.',
    notes: ['Sweet Cream Filling', 'Flaky Phyllo', 'Crushed Pistachio'],
    originLabel: 'Baklava Case',
    image: GENERATED_IMAGES.shobiyetBaklava,
    imageAlt: 'Crisp flaky golden triangular Shobiyet baklava pastries filled with thick velvety white sweet cream and topped with crushed green pistachios',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Single Piece',
  },
  {
    id: 'balloriya',
    name: 'Balloriya',
    subtitle: 'Pale-Gold Kataifi & Pistachio Square',
    category: 'yemeni-pastry',
    price: 3.0,
    description:
      'Featherlight, pale-golden shredded kataifi pastry generously layered with whole roasted green pistachios and a whisper of syrup.',
    notes: ['Whole Green Pistachios', 'Delicate Kataifi', 'Lightly Sweet'],
    originLabel: 'Baklava Case',
    image: GENERATED_IMAGES.balloriyaPistachio,
    imageAlt: 'Pale-gold shredded kataifi Balloriya squares densely layered with whole roasted emerald-green pistachios',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Single Piece',
  },
  {
    id: 'mini-baklava',
    name: 'Mini Baklava',
    subtitle: 'Bite-Sized Coffee Companion',
    category: 'yemeni-pastry',
    price: 2.3,
    description:
      'A crisp, bite-sized flaky baklava jewel crafted as the ideal sweet bite alongside an unsweetened finjan of Haraz coffee.',
    notes: ['Bite-Sized', 'Flaky Phyllo', 'Coffee Pairing'],
    originLabel: 'Baklava Case',
    image: GENERATED_IMAGES.miniBaklava,
    imageAlt: 'Dainty bite-sized flaky golden mini baklava jewels with walnuts and crushed pistachios served beside a porcelain finjan of Yemeni coffee',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Single Piece',
  },

  // ── SAVORY FATAYER & QUICHES ──
  {
    id: 'spinach-cheese-fatayer',
    name: 'Spinach Cheese Fatayer',
    subtitle: 'Warm Stuffed Savory Pastry',
    category: 'savory',
    price: 8.15,
    description:
      'Hand-folded golden pastry pocket stuffed with seasoned tender spinach and savory melted cheese, baked crisp.',
    notes: ['Seasoned Spinach', 'Melted Cheese', 'Golden Baked Crust'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Freshly baked golden spinach and cheese fatayer savory pastries on stoneware plate',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'chicken-fatayer',
    name: 'Chicken Fatayer',
    subtitle: 'Spiced Chicken Savory Pastry',
    category: 'savory',
    price: 8.15,
    description:
      'Flaky baked dough filled with tender chicken gently seasoned with warm Middle Eastern spices and herbs.',
    notes: ['Spiced Chicken', 'Fresh Herbs', 'Baked Golden'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Warm golden chicken fatayer pastry served on a rustic ceramic plate',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Halal Savory',
  },
  {
    id: 'meat-fatayer',
    name: 'Meat Fatayer',
    subtitle: 'Spiced Ground Beef Pastry',
    category: 'savory',
    price: 8.15,
    description:
      'Hearty hand-folded pastry filled with warmly spiced minced beef, sautéed onions, and traditional Yemeni aromatics.',
    notes: ['Spiced Beef', 'Sautéed Onion', 'Crisp Pastry'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Freshly baked golden meat fatayer savory turnover',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Halal Savory',
  },
  {
    id: 'mushroom-cheese-fatayer',
    name: 'Mushroom & Cheese Fatayer',
    subtitle: 'Roasted Mushroom Savory Pastry',
    category: 'savory',
    price: 8.15,
    description:
      'Earthy sautéed mushrooms folded with melted savory cheese inside a flaky, sesame-kissed baked crust.',
    notes: ['Roasted Mushrooms', 'Melted Cheese', 'Vegetarian'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Golden mushroom and cheese fatayer savory pastry',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'potato-fatayer',
    name: 'Potato Fatayer',
    subtitle: 'Spiced Herb Potato Pastry',
    category: 'savory',
    price: 8.15,
    description:
      'Comforting spiced mashed potatoes and aromatic herbs wrapped in golden, flaky oven-baked dough.',
    notes: ['Spiced Potato', 'Fresh Herbs', 'Vegetarian'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Warm oven-baked potato fatayer savory pastry',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'cheese-fatayer',
    name: 'Cheese Fatayer',
    subtitle: 'Three-Cheese Golden Turnover',
    category: 'savory',
    price: 8.15,
    description:
      'Classic boat-shaped golden pastry filled with a rich, creamy blend of melted Middle Eastern cheeses and herbs.',
    notes: ['Melted Cheese Blend', 'Toasted Sesame', 'Vegetarian'],
    originLabel: 'Savory Fatayer',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Golden cheese fatayer pastry dusted with toasted sesame seeds',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'spinach-cheese-quiche',
    name: 'Spinach & Cheese Quiche',
    subtitle: 'Flaky Butter Crust Quiche',
    category: 'savory',
    price: 8.13,
    description:
      'Velvety savory egg custard baked with fresh spinach and melted cheese in a crisp, golden butter crust.',
    notes: ['Fresh Spinach', 'Savory Custard', 'Butter Crust'],
    originLabel: 'House Quiche',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Artisanal slice of spinach and cheese quiche on stoneware plate',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'mediterranean-eggplant-quiche',
    name: 'Mediterranean Eggplant Quiche',
    subtitle: 'Roasted Eggplant & Herbs Quiche',
    category: 'savory',
    price: 9.0,
    description:
      'Silky oven-baked quiche layered with roasted eggplant, Mediterranean herbs, and rich melted cheese in flaky pastry.',
    notes: ['Roasted Eggplant', 'Mediterranean Herbs', 'Flaky Pastry'],
    originLabel: 'House Quiche',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Slice of Mediterranean eggplant quiche with roasted vegetables and herbs',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'goat-cheese-tomato-quiche',
    name: 'Goat Cheese & Tomato Quiche',
    subtitle: 'Tangy Chèvre & Roasted Tomato',
    category: 'savory',
    price: 9.0,
    description:
      'Creamy egg custard crowned with tangy goat cheese and sweet roasted tomatoes inside a tender golden pastry shell.',
    notes: ['Creamy Goat Cheese', 'Roasted Tomato', 'Fresh Parsley'],
    originLabel: 'House Quiche',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Slice of goat cheese and roasted tomato quiche plated on ceramic dish',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },
  {
    id: 'classic-veggie-quiche',
    name: 'Classic Veggie Quiche',
    subtitle: 'Seasonal Vegetables & Savory Custard',
    category: 'savory',
    price: 8.5,
    description:
      'Flaky golden butter crust filled with velvety eggs, cream, melted cheese, and fresh seasonal vegetables baked warm.',
    notes: ['Fresh Vegetables', 'Savory Custard', 'Flaky Butter Crust'],
    originLabel: 'House Quiche',
    image: GENERATED_IMAGES.fatayerQuiche,
    imageAlt: 'Slice of classic veggie quiche baked with seasonal vegetables and cheese',
    signature: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Vegetarian',
  },

  // ── DESSERTS & TARTS ──
  {
    id: 'vegan-tiramisu',
    name: 'Vegan Tiramisu',
    subtitle: 'Plant-Based Espresso Mascarpone',
    category: 'dessert',
    price: 7.5,
    description:
      'Espresso-soaked plant-based sponge layered with velvety dairy-free mascarpone cream and finished with dark cocoa powder.',
    notes: ['100% Vegan', 'Espresso Soaked', 'Dark Cocoa Dust'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tartsTiramisu,
    imageAlt: 'Slice of cocoa-dusted vegan tiramisu cake on dark stoneware plate',
    signature: true,
    lowOrNoCaffeine: true,
    dietaryFriendly: true,
    servedChilled: true,
    caffeineLabel: 'Vegan',
  },
  {
    id: 'pecan-tart',
    name: 'Pecan Tart',
    subtitle: 'Caramelized Toasted Pecan Shell',
    category: 'dessert',
    price: 6.88,
    description:
      'Crisp golden shortcrust pastry brimming with caramelized brown-sugar filling and whole toasted pecans.',
    notes: ['Toasted Pecans', 'Caramelized Filling', 'Buttery Shell'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tartsTiramisu,
    imageAlt: 'Golden individual toasted pecan tart on speckled ceramic plate',
    signature: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Artisan Tart',
  },
  {
    id: 'lime-cheesecake',
    name: 'Lime Cheesecake',
    subtitle: 'Bright Citrus Creamy Cheesecake',
    category: 'dessert',
    price: 8.0,
    description:
      'Silky, zesty lime cheesecake balanced against a buttery toasted crust—bright and refreshing beside spiced Adeni chai.',
    notes: ['Zesty Lime', 'Silky Cream Cheese', 'Toasted Crust'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tropicalCitrusCakes,
    imageAlt: 'Creamy citrus lime cheesecake with fresh lime wheel on stoneware plate',
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Chilled Dessert',
  },
  {
    id: 'gf-carmelo-cake',
    name: 'Gluten-Free Carmelo Cake',
    subtitle: 'Layered Caramel Sponge Cake',
    category: 'dessert',
    price: 8.75,
    description:
      'Tender gluten-free sponge layered with rich caramel cream, crafted to pair smoothly with medium-roast Haraz coffee.',
    notes: ['Gluten-Free', 'Rich Caramel', 'Velvety Layers'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.chocolateVelvetCakes,
    imageAlt: 'Layered sponge cake drizzled with rich glossy golden caramel sauce',
    signature: false,
    lowOrNoCaffeine: true,
    dietaryFriendly: true,
    servedChilled: true,
    caffeineLabel: 'Gluten-Free',
  },
  {
    id: 'blueberry-tart',
    name: 'Blueberry Tart',
    subtitle: 'Glazed Wild Blueberry Pastry',
    category: 'dessert',
    price: 9.3,
    description:
      'Plump, glossy blueberries glazed lightly over pastry cream in a crisp golden tart shell.',
    notes: ['Whole Blueberries', 'Pastry Cream', 'Crisp Tart Shell'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tartsTiramisu,
    imageAlt: 'Glossy fresh blueberry tart garnished with mint on speckled ceramic plate',
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Artisan Tart',
  },
  {
    id: 'vegan-lime-mango-cake',
    name: 'Vegan Lime Mango Cake',
    subtitle: 'Zesty Lime & Tropical Mango Sponge',
    category: 'dessert',
    price: 8.0,
    description:
      'Guest-favorite plant-based layer cake uniting bright citrus lime zest with lush, sweet mango cream.',
    notes: ['100% Vegan', 'Zesty Lime', 'Sweet Mango'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tropicalCitrusCakes,
    imageAlt: 'Vibrant slice of layered Vegan Lime Mango cake topped with golden mango glaze and fresh green lime zest',
    signature: true,
    lowOrNoCaffeine: true,
    dietaryFriendly: true,
    servedChilled: true,
    caffeineLabel: 'Vegan',
  },
  {
    id: 'vegan-very-berry-cake',
    name: 'Vegan Very Berry Cake',
    subtitle: 'Plant-Based Mixed Berry Layer Cake',
    category: 'dessert',
    price: 8.0,
    description:
      'Moist dairy-free sponge layered with vibrant mixed-berry compote and light plant-based whipped frosting.',
    notes: ['100% Vegan', 'Mixed Berries', 'Light Frosting'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tropicalCitrusCakes,
    imageAlt: 'Plant-based berry dessert slice crowned with fresh raspberries, blackberries, and blueberries',
    signature: false,
    lowOrNoCaffeine: true,
    dietaryFriendly: true,
    servedChilled: true,
    caffeineLabel: 'Vegan',
  },
  {
    id: 'ny-bambino-cheesecake',
    name: 'NY Bambino Cheesecake',
    subtitle: 'Classic Creamy New York Cheesecake',
    category: 'dessert',
    price: 7.5,
    description:
      'Rich, dense New York-style cheesecake baked smooth over a buttery toasted graham cracker crust.',
    notes: ['Creamy Cheesecake', 'Graham Crust', 'Classic Slice'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.tropicalCitrusCakes,
    imageAlt: 'Classic slice of creamy New York Bambino cheesecake over a golden graham cracker crust topped with berries',
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Chilled Dessert',
  },
  {
    id: 'devils-food-cake',
    name: "Devil's Food Cake",
    subtitle: 'Rich Dark Cocoa Layer Cake',
    category: 'dessert',
    price: 7.5,
    description:
      'Deep, moist dark-chocolate sponge crafted with rich cocoa powder and silky chocolate fudge frosting.',
    notes: ['Dark Cocoa', 'Moist Sponge', 'Fudge Frosting'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.chocolateVelvetCakes,
    imageAlt: "Rich slice of dark cocoa Devil's Food chocolate layer cake with fudge frosting on ceramic plate",
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Chocolate Cake',
  },
  {
    id: 'red-velvet-cake',
    name: 'Red Velvet Cake',
    subtitle: 'Crimson Cocoa & Cream Cheese Frosting',
    category: 'dessert',
    price: 7.5,
    description:
      'Tender, vibrant red velvet sponge layered generously with smooth tangy cream cheese frosting.',
    notes: ['Velvet Sponge', 'Cream Cheese Frosting', 'House Slice'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.chocolateVelvetCakes,
    imageAlt: 'Vibrant crimson slice of Red Velvet layer cake with thick white cream cheese frosting',
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Chilled Dessert',
  },
  {
    id: 'choc-cara-cake',
    name: 'Choc Cara Cake',
    subtitle: 'Chocolate & Salted Caramel Cake',
    category: 'dessert',
    price: 8.25,
    description:
      'Indulgent chocolate cake ribboned with velvety caramel cream—an evening favorite alongside bold dark Haraz coffee.',
    notes: ['Rich Chocolate', 'Velvety Caramel', 'Evening Sweet'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.chocolateVelvetCakes,
    imageAlt: 'Decadent dark chocolate layer cake drizzled with glossy golden salted caramel',
    signature: false,
    lowOrNoCaffeine: true,
    servedChilled: true,
    caffeineLabel: 'Chilled Dessert',
  },
];

export const HARAZ_ORIGIN_CHAPTERS: HarazOriginChapter[] = [
  {
    id: 'terroir',
    stepNumber: '01',
    title: 'Mountains of Haraz',
    region: 'Western Highlands, Yemen',
    elevation: '2,100 – 2,400 m',
    headline: 'Steep stone terraces where heirloom micro-beans mature slowly',
    description:
      'Our coffee is sourced from the terraced slopes of Haraz in western Yemen. Grown at high altitude in mineral-rich volcanic soil without synthetic irrigation, each heirloom cherry concentrates complex aromatics that cannot be replicated at lower elevations.',
    keyMetricLabel: 'Bean Size vs. Standard Arabica',
    keyMetricValue: '60% Smaller',
    sensoryNote: 'Dense, concentrated cell structure yielding deep aroma in every cup.',
  },
  {
    id: 'harvest',
    stepNumber: '02',
    title: 'Regional Sun-Drying',
    region: 'Village Rooftop Terraces',
    elevation: '14 – 21 Days',
    headline: 'Every mountain valley preserves its own drying craft',
    description:
      'Different regions across Yemen maintain generations-old methods for hand-picking ripe cherries and drying them naturally in mountain air. Whole cherries dry slowly in the sun, infusing the inner seed with subtle dried-fruit sweetness while yielding prized qishr husks.',
    keyMetricLabel: 'Processing Method',
    keyMetricValue: '100% Sun-Dried Natural',
    sensoryNote: 'Produces both dense green beans and fragrant coffee cherry husks.',
  },
  {
    id: 'flavor',
    stepNumber: '03',
    title: 'The Haraz Cup Profile',
    region: 'Roasted & Spiced in Oakland',
    elevation: 'Three-Stage Finish',
    headline: 'Earthy first, aromatic next, with a lingering chocolatey finish',
    description:
      'As founder Hamza Ghalid describes it, true Yemeni coffee unfolds in three unmistakable waves: earthy depth on the first sip, lifted by freshly ground cardamom, ginger, or cinnamon, and settling into a rich, chocolatey aftertaste that pairs effortlessly with late-evening conversation.',
    keyMetricLabel: 'Signature Tasting Arc',
    keyMetricValue: 'Earthy · Aromatic · Cocoa',
    sensoryNote: 'Balanced to shine black in a finjan or velvety with cream.',
  },
];

export const TRADITIONAL_BREWS: TraditionalBrew[] = [
  {
    id: 'brew-mufawar',
    name: 'Mofawar',
    arabicTranslit: 'Qahwa Mofawar',
    roastOrBase: 'Medium-Roast Haraz Beans',
    brewTemp: '94 °C',
    steepTime: '5 min simmer',
    description:
      'The welcoming gateway to Yemeni coffee: medium-roasted Haraz grounds boiled gently with green cardamom and finished with creamy milk.',
    spiceProfile: {
      cardamom: 85,
      ginger: 20,
      cinnamonClove: 30,
      bodyRichness: 88,
    },
    ritualSteps: [
      'Finely ground medium-roast Haraz beans are whisked into simmering water.',
      'Freshly cracked green cardamom pods steep as the crema rises twice.',
      'Finished with silky evaporated cream and poured steaming from the dallah.',
    ],
    pairingRecommendation: 'Pairs best with warm Khaliat Alnahl or Sabaya.',
  },
  {
    id: 'brew-jubani',
    name: 'Jubani',
    arabicTranslit: 'Qahwa Jubani',
    roastOrBase: 'Light-Roast Coffee & Husks',
    brewTemp: '96 °C',
    steepTime: '7 min decoction',
    description:
      'A classic highland bridge between coffee and spiced infusion, marrying light-roast Haraz beans with roasted coffee husks, ginger, and cinnamon.',
    spiceProfile: {
      cardamom: 75,
      ginger: 80,
      cinnamonClove: 70,
      bodyRichness: 65,
    },
    ritualSteps: [
      'Light-roast beans and golden qishr husks are combined in equal harmony.',
      'Crushed ginger, cardamom, and cinnamon simmer slowly to unlock bright warmth.',
      'Strained cleanly into warm ceramic cups with an aromatic golden sheen.',
    ],
    pairingRecommendation: 'Pairs best with Burma with Pistachio or Pecan Tart.',
  },
  {
    id: 'brew-qishr',
    name: 'Qishr',
    arabicTranslit: 'Spiced Coffee Husk Tea',
    roastOrBase: 'Sun-Dried Coffee Cherry Husks',
    brewTemp: '98 °C',
    steepTime: '8 min steep',
    description:
      'Centuries older than espresso and beloved after sunset: naturally low-caffeine dried coffee cherry husks steeped with warming ginger and cinnamon.',
    spiceProfile: {
      cardamom: 45,
      ginger: 90,
      cinnamonClove: 80,
      bodyRichness: 45,
    },
    ritualSteps: [
      'Sun-dried Haraz coffee husks are lightly toasted to release fruity sweetness.',
      'Simmered gently with sliced ginger and cinnamon bark until amber-gold.',
      'Served piping hot for late-evening reading and conversation without jitters.',
    ],
    pairingRecommendation: 'Pairs best with Spinach Cheese Fatayer or Vegan Tiramisu.',
  },
  {
    id: 'brew-adeni',
    name: 'Adeni Chai',
    arabicTranslit: 'Shai Adeni',
    roastOrBase: 'Full-Leaf Black Tea & Cream',
    brewTemp: '98 °C',
    steepTime: '10 min simmer',
    description:
      'Born in the historic port city of Aden: brisk black tea infused with whole cardamom, cloves, nutmeg, and cinnamon, enriched with velvety milk.',
    spiceProfile: {
      cardamom: 90,
      ginger: 35,
      cinnamonClove: 92,
      bodyRichness: 95,
    },
    ritualSteps: [
      'Whole green cardamom, cloves, cinnamon, and nutmeg bloom in simmering water.',
      'Full-bodied black tea leaves steep until deep mahogany.',
      'Evaporated milk is folded in and reduced briefly for a caramel-silky finish.',
    ],
    pairingRecommendation: 'Pairs best with Sabaya or Mediterranean Eggplant Quiche.',
  },
];

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function calculateCustomizedPrice(
  item: MenuItem,
  customization: DrinkCustomization
): number {
  if (isFoodCategory(item.category)) {
    return item.price;
  }
  const sizeDelta = DRINK_SIZES.find((s) => s.id === customization.size)?.priceDelta ?? 0;
  const milkDelta = MILK_OPTIONS.find((m) => m.id === customization.milk)?.priceDelta ?? 0;
  return item.price + sizeDelta + milkDelta;
}

export function formatCustomizationSummary(
  item: MenuItem,
  customization: DrinkCustomization
): string {
  if (isFoodCategory(item.category)) {
    const prepLabel = item.servedChilled
      ? 'Served Chilled'
      : (PASTRY_WARMING_OPTIONS.find((w) => w.id === (customization.warming ?? 'warmed'))?.label ??
        'Warmed to Order');
    return customization.note.trim()
      ? `${prepLabel} · Note: ${customization.note.trim()}`
      : prepLabel;
  }

  const sizeLabel = DRINK_SIZES.find((s) => s.id === customization.size)?.label ?? '12 oz Cup';
  const tempLabel = customization.temperature === 'iced' ? 'Iced' : 'Hot';
  const spiceLabel = SPICE_LEVELS.find((s) => s.id === customization.spice)?.label ?? 'Traditional';
  const sweetLabel =
    SWEETNESS_LEVELS.find((s) => s.id === customization.sweetness)?.label ?? 'Lightly Sweet';
  const milkLabel = MILK_OPTIONS.find((m) => m.id === customization.milk)?.label ?? 'Whole Milk';

  const parts = [sizeLabel, tempLabel, spiceLabel, sweetLabel, milkLabel];
  if (customization.note.trim()) {
    parts.push(`Note: ${customization.note.trim()}`);
  }
  return parts.join(' · ');
}
