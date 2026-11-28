// ─── Types ───────────────────────────────────────────────────────

export interface StorySection {
  title: string;
  description: string;
}

export interface FlagshipProduct {
  id: string;
  tamilName: string;
  englishName: string;
  tagline: string;
  folderPath: string;
  totalFrames: number;
  whatsappNumber: string;
  highlights: string[];
  packSizes: string[];
  storySections: StorySection[];
}

export type ProductCategory =
  | "mara-chekku-oils"
  | "coconuts-produce"
  | "banana-festive-trees";

export interface Product {
  id: string;
  name: string;
  tamilName: string;
  category: ProductCategory;
  description: string;
  variants: string[];
  image: string;
  badge?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  tamilSubtitle?: string;
  takeawayTag?: string;
  description: string;
  image: string;
}

// ─── Brand & Contact Data ─────────────────────────────────────────

export const CONTACT_PERSON = "T. Bala Murali";
export const WHATSAPP_NUMBER = "919629030400";
export const WHATSAPP_NUMBER_DISPLAY = "+91 96290 30400";
export const SECONDARY_PHONE = "9345485194";
export const SECONDARY_PHONE_DISPLAY = "+91 93454 85194";
export const EMAIL_ADDRESS = "tbalamurali07@gmail.com";
export const FARM_ADDRESS =
  "4/323 A, Gandhiji Main Rd, Aathuppalam, Chinnakadai, Gandhiji Street, Paramakudi, Tamil Nadu 623707";

export const flagship: FlagshipProduct = {
  id: "mara-chekku-coconut-oil",
  tamilName: "தாமோதரன் தேங்காய் எண்ணெய்",
  englishName: "Dhamodharan Pure Coconut Oil",
  tagline: "Wood-Pressed Tradition. Liquid Gold Purity.",
  folderPath: "/images/coconut-oil",
  totalFrames: 235,
  whatsappNumber: WHATSAPP_NUMBER,
  highlights: [
    "100% Unrefined",
    "Traditional Mara Chekku",
    "Sun-Dried Farm Copra",
    "Zero Chemicals & Preservatives",
  ],
  packSizes: [
    "500 ml Bottle",
    "1 Litre Bottle",
    "2 Litre Bottle",
    "5L / 15L Bulk Tin",
  ],
  storySections: [
    {
      title: "Direct From Our Coconut Groves",
      description:
        "Hand-harvested mature coconuts sun-dried naturally for peak aroma.",
    },
    {
      title: "Slow-Pressed in Wooden Mara Chekku",
      description:
        "Extracted at low temperature to preserve natural lauric acid, vitamins, and sweet coconut fragrance.",
    },
    {
      title: "Pure, Unfiltered & Chemical-Free",
      description:
        "Naturally settled without bleaching, artificial scents, or mineral oil blends.",
    },
    {
      title: "For Kitchen, Hair & Holistic Wellness",
      description:
        "Trusted for traditional South Indian cooking, baby care, and daily skin & hair nourishment.",
    },
  ],
};

export const products: Product[] = [
  {
    id: "mara-chekku-coconut-oil",
    name: "Pure Mara Chekku Coconut Oil",
    tamilName: "தாமோதரன் மரச்செக்கு தேங்காய் எண்ணெய்",
    category: "mara-chekku-oils",
    description:
      "Wood-pressed virgin coconut oil extracted from sun-dried copra in rotary Mara Chekku. Rich in lauric acid with authentic aroma for kitchen, hair & holistic wellness.",
    variants: [
      "500 ml Bottle",
      "1 Litre Bottle",
      "2 Litre Bottle",
      "5L / 15L Bulk Tin",
    ],
    image: "/images/sections/oil-lineup-studio.webp",
    badge: "Flagship Pure Oil",
  },
  {
    id: "fresh-coconuts",
    name: "Fresh Coconuts & Tender Coconuts",
    tamilName: "தேங்காய் & இளநீர்",
    category: "coconuts-produce",
    description:
      "Grade-A mature coconuts harvested daily from our groves for home kitchens, temples, wedding poojas, and sweet hydrating tender green coconuts.",
    variants: [
      "Mature Farm Coconuts",
      "Sweet Green Tender Coconuts",
      "Temple Pooja Lots (100+)",
      "Wholesale Catering Sacks",
    ],
    image: "/images/sections/coconuts.webp",
    badge: "Daily Harvest",
  },
  {
    id: "banana-leaves",
    name: "Banana Leaf Bundles",
    tamilName: "வாழை இலை கட்டு",
    category: "coconuts-produce",
    description:
      "Crisp, tender whole dining banana leaves cut fresh each morning for authentic traditional feasts, caterers, hotels, and festivals.",
    variants: [
      "Full Dining Leaves",
      "Tiffin Leaves",
      "Wedding & Hotel Bundles (500+)",
      "Daily Catering Supply",
    ],
    image: "/images/sections/banana-leaves.webp",
    badge: "Fresh Cut Daily",
  },
  {
    id: "farm-bananas",
    name: "All Varieties of Bananas & Banana Flower",
    tamilName: "வாழைப்பழம் & வாழைப்பூ",
    category: "coconuts-produce",
    description:
      "Naturally tree-ripened pesticide-free farm bananas along with fiber-rich fresh banana blossom (vazhaipoo) for traditional South Indian culinary cooking.",
    variants: [
      "Nendran",
      "Poovan",
      "Rasthali",
      "Yelakki",
      "Red Banana (செவ்வாழை)",
      "Fresh Vazhaipoo (வாழைப்பூ)",
    ],
    image: "/images/sections/bananas-flower.webp",
    badge: "Naturally Ripened",
  },
  {
    id: "banana-trees",
    name: "Adult Banana Trees & Festive Saplings",
    tamilName: "வாழை மரம் & கன்றுகள்",
    category: "banana-festive-trees",
    description:
      "Full-height bearing banana trees with fruit bunches for auspicious wedding and festival archways, plus disease-resistant cultivation saplings.",
    variants: [
      "Full Festive Trees (Weddings & Temples)",
      "Housewarming Arch Pairs",
      "Tissue Culture Saplings",
      "High-Yield Sucker Saplings",
    ],
    image: "/images/sections/banana-trees.webp",
    badge: "Festive & Farm",
  },
  {
    id: "poosani-lemon",
    name: "White Pumpkin (Vella Poosani) & Fresh Lemons",
    tamilName: "வெள்ளை பூசணிக்காய் & எலுமிச்சை",
    category: "coconuts-produce",
    description:
      "Farm-grown giant white ash gourds (vella poosani) for cooling juices, temple rituals & sambar, alongside juicy farm-fresh yellow lemons.",
    variants: [
      "Farm-Fresh Vella Poosani (Ash Gourd)",
      "Juicy Yellow Lemons",
      "Wholesale Catering Sacks",
      "Temple Ritual Supply",
    ],
    image: "/images/sections/poosani-lemon.webp",
    badge: "Farm Fresh",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Farm Harvesting & Selective Copra Grading",
    subtitle: "Selective Hand-Harvesting",
    tamilSubtitle: "தரமான தேங்காய் தேர்வு",
    takeawayTag: "Selective Copra Grading",
    description:
      "Mature coconuts are hand-harvested from our groves and dehusked to select dense, nutrient-rich copra for pressing.",
    image: "/images/sections/grove.webp",
  },
  {
    step: 2,
    title: "Enclosed Solar Tunnel Drying",
    subtitle: "100% Dust-Free & Hygienic",
    tamilSubtitle: "தூய்மையான சூரிய உலர்த்தல்",
    takeawayTag: "Dust-Free Solar Tunnel",
    description:
      "Copra is dried naturally in high-efficiency enclosed solar greenhouse dryers, protecting it completely from moisture, dust, and contaminants.",
    image: "/images/sections/solar-dryer.webp",
  },
  {
    step: 3,
    title: "Rotary Mara Chekku Pressing",
    subtitle: "Food-Grade Stainless Steel Rotary Mara Chekku",
    tamilSubtitle: "வாகை மரச்செக்கு பிழிதல்",
    takeawayTag: "Slow Wood-Pressed <40°C",
    description:
      "Cold-pressed at gentle low RPM in wood-lined churns to extract virgin coconut oil with zero heat generation, preserving natural vitamins and sweet aroma.",
    image: "/images/sections/modern-chekku.webp",
  },
  {
    step: 4,
    title: "Natural Sedimentation & Hygienic Bottling",
    subtitle: "Zero Heating & Chemical Bleaching",
    tamilSubtitle: "இயற்கை படிவு முறை & பாட்டிலிங்",
    takeawayTag: "Zero Chemical Bleaching",
    description:
      "Golden raw oil is rested in food-grade settling tanks under natural sunlight, then bottled and sealed for direct farm dispatch.",
    image: "/images/sections/pure-pouring.webp",
  },
];

export const categoryLabels: Record<string, string> = {
  all: "All Products",
  "mara-chekku-oils": "Mara Chekku Oils",
  "coconuts-produce": "Coconuts & Produce",
  "banana-festive-trees": "Banana & Festive Trees",
};

export function getWhatsAppUrl(product: string, variant?: string): string {
  let message = `Hi, I'm interested in *${product}*`;
  if (variant) message += ` (${variant})`;
  message +=
    " from Dhamodharan Farms. Please share availability and pricing.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
