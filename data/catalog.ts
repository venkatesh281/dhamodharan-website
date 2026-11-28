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

export type ProductCategory = "mara-chekku-oils" | "farm-produce";

export interface Product {
  id: string;
  name: string;
  tamilName: string;
  category: ProductCategory;
  description: string;
  variants: string[];
  icon: string;
  badge?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

// ─── Data ────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = "919876543210"; // Replace with your real number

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
    "5 Litre Can",
    "15 Litre Bulk Tin",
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
    tamilName: "மரச்செக்கு தேங்காய் எண்ணெய்",
    category: "mara-chekku-oils",
    description:
      "100% wood-pressed virgin coconut oil from our farm copra. Rich in lauric acid with natural coconut aroma.",
    variants: ["500 ml Bottle", "1 Litre Bottle", "5 Litre Can", "15 Litre Bulk Tin"],
    icon: "oil",
    badge: "Flagship",
  },
  {
    id: "fresh-coconuts",
    name: "Fresh Mature & Tender Coconuts",
    tamilName: "தேங்காய் & இளநீர்",
    category: "farm-produce",
    description:
      "Sourced daily for homes, temples & retail. Grade-A mature coconuts and sweet tender coconuts.",
    variants: ["Daily Supply", "Bulk (100+)", "Temple & Event Orders"],
    icon: "coconut",
  },
  {
    id: "banana-leaves",
    name: "Fresh Banana Leaves",
    tamilName: "வாழை இலை",
    category: "farm-produce",
    description:
      "Full-size dining leaves for weddings, caterers, hotels & festivals. Freshly cut and hygienically packed.",
    variants: ["Standard Dining Size", "Wedding Bulk (500+)", "Hotel Weekly Supply"],
    icon: "leaf",
  },
  {
    id: "farm-bananas",
    name: "Farm-Fresh Bananas",
    tamilName: "வாழைப்பழம்",
    category: "farm-produce",
    description:
      "Premium varieties ripened naturally on our farms. Available in Nendran, Poovan, Rasthali & Yelakki.",
    variants: ["Nendran", "Poovan", "Rasthali", "Yelakki"],
    icon: "banana",
  },
  {
    id: "banana-saplings",
    name: "Banana Trees & Healthy Saplings",
    tamilName: "வாழை கன்றுகள்",
    category: "farm-produce",
    description:
      "Disease-free tissue culture & sucker saplings for cultivation. All major varieties available.",
    variants: [
      "Tissue Culture Saplings",
      "Sucker Saplings",
      "Bulk (100+ saplings)",
    ],
    icon: "sapling",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Farm Harvesting & Copra Sun-Drying",
    description:
      "Mature coconuts are hand-harvested from our groves and the copra is sun-dried naturally for 3-5 days to develop rich flavour and aroma.",
    icon: "sun",
  },
  {
    step: 2,
    title: "Traditional Wooden Churn Pressing",
    description:
      "Dried copra is cold-pressed in our traditional wooden bull-driven Mara Chekku at low RPM, preserving all natural nutrients.",
    icon: "press",
  },
  {
    step: 3,
    title: "Natural Sunlight Sedimentation",
    description:
      "The freshly pressed oil is allowed to settle naturally under sunlight — zero heating, zero chemical refining, zero bleaching.",
    icon: "filter",
  },
  {
    step: 4,
    title: "Hygienic Bottling & Direct Dispatch",
    description:
      "Pure settled oil is bottled in food-grade containers in our hygienic facility and dispatched directly from our farm to your doorstep.",
    icon: "bottle",
  },
];

export const categoryLabels: Record<string, string> = {
  all: "All Products",
  "mara-chekku-oils": "Mara Chekku Oils",
  "farm-produce": "Farm Produce",
};

export function getWhatsAppUrl(product: string, variant?: string): string {
  let message = `Hi, I'm interested in *${product}*`;
  if (variant) message += ` (${variant})`;
  message +=
    " from Dhamodharan Farms. Please share availability and pricing.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
