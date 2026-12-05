export type MenuCategory = 'coffee' | 'tea' | 'pastry';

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
  caffeineLabel: string;
  defaultMilk?: MilkId;
  defaultSpice?: SpiceId;
  defaultSweetness?: SweetnessId;
  supportsDallah?: boolean;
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

export const CAFE_INFO = {
  name: 'Mohka House',
  tagline: 'Yemeni Coffee & Tea House',
  addressLine1: '2139 MacArthur Blvd',
  crossStreet: 'at Fruitvale Ave',
  neighborhood: 'Dimond District',
  cityStateZip: 'Oakland, CA 94602',
  fullAddress: '2139 MacArthur Blvd, Oakland, CA 94602',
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
};

export const GENERATED_IMAGES = {
  heroPour: '/src/assets/images/hero_mohka_pour_1796460846448.jpg',
  mufawar: '/src/assets/images/menu_mufawar_coffee_1796460847493.jpg',
  adeniChai: '/src/assets/images/menu_adeni_chai_1796460847763.jpg',
  pistachioIced: '/src/assets/images/menu_qishr_iced_1796460848447.jpg',
  khaliatNahal: '/src/assets/images/menu_khaliat_nahal_1796460849493.jpg',
  sanaaLounge: '/src/assets/images/story_sanaa_lounge_1796460850573.jpg',
};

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
  { id: 'warmed', label: 'Warmed to Order', detail: 'Fresh from the oven' },
  { id: 'room-temp', label: 'Room Temperature', detail: 'Ready to travel' },
];

export const PICKUP_SLOTS: string[] = [
  'Ready ASAP (~15 min)',
  'Today · 4:30 PM',
  'Today · 6:00 PM',
  'Today · 7:30 PM',
  'Today · 8:45 PM (Late Evening)',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'mufawar',
    name: 'Mufawar',
    subtitle: 'Traditional Yemeni Spiced Coffee',
    category: 'coffee',
    price: 5.75,
    description:
      'Medium-roast Haraz mountain beans slow-brewed with freshly ground green cardamom and finished with velvety cream for an earthy, chocolatey finish.',
    notes: ['Haraz Medium Roast', 'Green Cardamom', 'Velvety Cream'],
    originLabel: 'Haraz Mountains',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Steaming ceramic cup of Yemeni Mufawar coffee beside cardamom pods and a date',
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
    price: 6.0,
    description:
      'A centuries-old highland recipe uniting lightly roasted Haraz coffee, sun-dried coffee husks, fresh ginger, cardamom, and warm cinnamon bark.',
    notes: ['Haraz Light Roast', 'Coffee Husk', 'Ginger & Cinnamon'],
    originLabel: 'Highland Blend',
    image: GENERATED_IMAGES.heroPour,
    imageAlt: 'Brass dallah pouring steaming spiced Yemeni Jubani coffee into a finjan cup',
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Moderate Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'pistachio-cardamom-latte',
    name: 'Pistachio Cardamom Latte',
    subtitle: 'House Signature Espresso',
    category: 'coffee',
    price: 6.75,
    description:
      'Rich Haraz espresso swirled over silky roasted pistachio cream, fragrant green cardamom, and cold or steamed milk crowned with crushed pistachios.',
    notes: ['Haraz Espresso', 'Roasted Pistachio', 'Cardamom'],
    originLabel: 'Dimond Favorite',
    image: GENERATED_IMAGES.pistachioIced,
    imageAlt: 'Layered iced pistachio cardamom latte topped with crushed pistachios',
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
    id: 'sanaani-spiced-latte',
    name: "Sana'ani Spiced Latte",
    subtitle: 'Cinnamon & Cardamom Espresso',
    category: 'coffee',
    price: 6.25,
    description:
      'Our house Haraz double espresso folded into micro-foamed milk infused with toasted cinnamon, nutmeg, and aromatic cardamom pods.',
    notes: ['Haraz Espresso', 'Cinnamon Bark', 'Cocoa Finish'],
    originLabel: 'Sanaa Inspired',
    image: GENERATED_IMAGES.mufawar,
    imageAlt: 'Warm Sanaani spiced latte with golden cardamom crema on sandstone',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Double Espresso',
    defaultMilk: 'whole',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: false,
  },
  {
    id: 'haraz-dark-finjan',
    name: 'Haraz Dark Roast Finjan',
    subtitle: 'Unfiltered Yemeni Black Coffee',
    category: 'coffee',
    price: 5.25,
    description:
      'Small, high-altitude Haraz beans roasted dark and brewed unfiltered for dense body, earthy spice, and an unmistakable dark-chocolate aftertaste.',
    notes: ['Dark Roast', 'Earthy Aroma', 'Dark Chocolate'],
    originLabel: 'Single-Origin Haraz',
    image: GENERATED_IMAGES.heroPour,
    imageAlt: 'Traditional Yemeni dark roast poured from hammered brass dallah',
    signature: false,
    icedAvailable: false,
    lowOrNoCaffeine: false,
    caffeineLabel: 'Full Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'light',
    defaultSweetness: 'unsweetened',
    supportsDallah: true,
  },
  {
    id: 'adeni-chai',
    name: 'Adeni Chai',
    subtitle: 'Spiced Yemeni Milk Tea',
    category: 'tea',
    price: 5.5,
    description:
      'Robust black tea simmered slowly with whole cardamom pods, cloves, freshly grated nutmeg, cinnamon, and rich cream in the coastal tradition of Aden.',
    notes: ['Black Tea', 'Clove & Nutmeg', 'Evaporated Cream'],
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
    name: 'Traditional Qishr',
    subtitle: 'Spiced Coffee Cherry Husk Tea',
    category: 'tea',
    price: 5.5,
    description:
      'A comforting, naturally low-caffeine evening staple brewed from sun-dried Yemeni coffee husks simmered with ginger root and sweet cinnamon.',
    notes: ['Coffee Cherry Husk', 'Warm Ginger', 'Sweet Cinnamon'],
    originLabel: 'Evening Favorite',
    image: GENERATED_IMAGES.pistachioIced,
    imageAlt: 'Warm golden ceramic cup of traditional Yemeni Qishr spiced husk tea',
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Low Caffeine',
    defaultMilk: 'none',
    defaultSpice: 'traditional',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'sanaa-mint-cardamom',
    name: 'Sanaa Mint & Cardamom Tea',
    subtitle: 'Herbal Garden Infusion',
    category: 'tea',
    price: 4.75,
    description:
      'Fresh garden mint leaves steeped with lightly bruised green cardamom pods for a bright, soothing late-night cup without caffeine.',
    notes: ['Fresh Mint', 'Green Cardamom', 'Wildflower Honey'],
    originLabel: 'Herbal Steep',
    image: GENERATED_IMAGES.adeniChai,
    imageAlt: 'Aromatic spiced herbal tea on warm travertine stone',
    signature: false,
    icedAvailable: true,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Caffeine-Free',
    defaultMilk: 'none',
    defaultSpice: 'light',
    defaultSweetness: 'light',
    supportsDallah: true,
  },
  {
    id: 'khaliat-nahal',
    name: 'Khaliat Nahal',
    subtitle: 'Honeycomb Pull-Apart Bread',
    category: 'pastry',
    price: 8.5,
    description:
      'Pillowy golden brioche buns filled with velvety cream cheese, brushed in warm floral honey, and showered with toasted white and black sesame seeds.',
    notes: ['Baked Warm', 'Cream Cheese', 'Blossom Honey & Sesame'],
    originLabel: 'House Bake',
    image: GENERATED_IMAGES.khaliatNahal,
    imageAlt: 'Golden Khaliat Nahal Yemeni honeycomb pull-apart bread glazed in honey and sesame',
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Baked Daily',
  },
  {
    id: 'pistachio-milk-cake',
    name: 'Pistachio Milk Cake',
    subtitle: 'Cardamom Three-Milk Sponge',
    category: 'pastry',
    price: 7.75,
    description:
      'Tender sponge cake soaked in lightly spiced cardamom milk, finished with pistachio Chantilly cream, crushed green pistachios, and rose petals.',
    notes: ['Roasted Pistachio', 'Cardamom Milk', 'Rose Petals'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.khaliatNahal,
    imageAlt: 'Slice of pistachio milk cake topped with crushed pistachios and dried rose petals',
    signature: true,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Chilled Dessert',
  },
  {
    id: 'saffron-tres-leches',
    name: 'Saffron Tres Leches',
    subtitle: 'Golden Milk-Soaked Cake',
    category: 'pastry',
    price: 7.5,
    description:
      'Airy vanilla sponge steeped in aromatic saffron-infused milk and crowned with lightly sweetened whipped cream.',
    notes: ['Saffron Threads', 'Sweet Milk', 'Whipped Cream'],
    originLabel: 'Patisserie Case',
    image: GENERATED_IMAGES.khaliatNahal,
    imageAlt: 'Warm artisanal Middle Eastern milk cake slice on stoneware plate',
    signature: false,
    icedAvailable: false,
    lowOrNoCaffeine: true,
    caffeineLabel: 'Chilled Dessert',
  },
  {
    id: 'baklava-cheesecake',
    name: 'Honey Walnut Baklava Cheesecake',
    subtitle: 'Crisp Phyllo & Spiced Cream',
    category: 'pastry',
    price: 8.0,
    description:
      'Silky baked cheesecake layered over crisp honey-drenched walnut phyllo for an ideal companion to dark Haraz coffee or Adeni chai.',
    notes: ['Crisp Phyllo', 'Toasted Walnuts', 'Orange Blossom Honey'],
    originLabel: 'Evening Pairing',
    image: GENERATED_IMAGES.khaliatNahal,
    imageAlt: 'Artisanal honey and pistachio pastry plated on ceramic stoneware',
    signature: false,
    icedAvailable: false,
    lowOrNoCaffeine: true,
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
    name: 'Mufawar',
    arabicTranslit: 'Qahwa Mufawar',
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
    pairingRecommendation: 'Pairs best with warm Khaliat Nahal honeycomb bread.',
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
    pairingRecommendation: 'Pairs best with Pistachio Milk Cake.',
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
    pairingRecommendation: 'Pairs best with Honey Walnut Baklava Cheesecake.',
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
    pairingRecommendation: 'Pairs best with Khaliat Nahal or Saffron Tres Leches.',
  },
];

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function calculateCustomizedPrice(
  item: MenuItem,
  customization: DrinkCustomization
): number {
  if (item.category === 'pastry') {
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
  if (item.category === 'pastry') {
    const warmLabel =
      PASTRY_WARMING_OPTIONS.find((w) => w.id === (customization.warming ?? 'warmed'))?.label ??
      'Warmed to Order';
    return customization.note.trim()
      ? `${warmLabel} · Note: ${customization.note.trim()}`
      : warmLabel;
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
