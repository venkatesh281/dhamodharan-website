# Dhamodharan (தாமோதரன்) 🌿
### Pure Mara Chekku Coconut Oil & Farm Produce • Premium Scrollytelling Brand Showcase

A cinematic, interactive single-page brand showcase and direct enquiry website for **Dhamodharan** (தாமோதரன்) — a traditional Tamil Nadu agricultural farm and artisanal cold-pressed Mara Chekku (wood-pressed) pure oil producer.

Built with an Awwwards-inspired aesthetic featuring a high-performance **235-frame HTML5 Canvas scrollytelling engine**, bilingual typography (English + Tamil), high-DPI Retina resolution, and a zero-friction **WhatsApp direct enquiry model**.

---

## 📸 Overview

- **Aesthetic**: Sunlit organic luxury (`#F5F2EB` warm studio ivory, `#1B4332` deep forest green, `#2D6A4F` leaf green, and `#D4A017` cold-pressed golden amber).
- **Business Model**: **No e-commerce cart, payment gateways, or checkout friction.** Every product card and call-to-action drives direct retail and wholesale enquiries via WhatsApp with pre-filled order messages and an interactive Quick Enquiry Modal.
- **Cultural Authenticity**: Bilingual typography seamlessly integrating English with crisp Tamil script (`தாமோதரன் மரச்செக்கு எண்ணெய் & விவசாய விளைபொருட்கள்`).

---

## ✨ Key Features

### 1. 235-Frame HTML5 Canvas Scrollytelling Engine
- Smooth 60fps linear interpolation (**lerp: 0.12**) across 235 sequential studio frames (`1.jpg` to `235.jpg`).
- **High-DPI / Retina Resolution**: Dynamically scales to `Math.min(window.devicePixelRatio, 2)` with `ctx.imageSmoothingQuality = 'high'` for razor-sharp rendering on high-resolution displays.
- **Start & End High-Res Locks**: Preloads and seamlessly crossfades `/images/first_look.webp` (initial hero view) and `/images/final_look.webp` (resting bottle with droplets and branding) at exact pixel coordinates with zero ghosting.

### 2. Dedicated Mobile Responsiveness (`< 1024px`)
- **Top Visual Stage**: Dedicated stage for the canvas from `y = 64px` down to `52%` of viewport height, horizontally centered on the bottle and coconut.
- **Bottom Reading Zone**: Text overlays anchored to the bottom 48% of the viewport on a clean, solid `#F5F2EB` background. **Zero text-over-bottle collision.**
- **Full Viewport Fill**: Uses `100dvh` to eliminate mobile browser address bar gaps.

### 3. Desktop Left-Column Alignment (`>= 1024px`)
- Dedicated left 46% column with generous responsive padding (`pl-12 xl:pl-20`) leaving the right 54% as clean negative space for the swirling oil bottle.
- Soft horizontal gradient overlay (`linear-gradient(90deg, #F5F2EB 0%, #F5F2EB 38%, rgba(245,242,235,0) 58%)`) melts canvas edges invisibly.

### 4. 4 Synchronized Story Blocks
1. **Initial View**: Tamil badge, bold Forest Green title, flagship highlights, and immediate action buttons.
2. **Stage 01 (Sourcing)**: *"Direct From Our Coconut Groves"* — Hand-harvested mature coconuts sun-dried naturally.
3. **Stage 02 (Extraction)**: *"Slow-Pressed in Wooden Mara Chekku"* — Low RPM extraction preserving natural lauric acid, vitamins, and sweet fragrance.
4. **Stage 03 (Liquid Gold & Wellness)**: *"Pure, Unfiltered & Chemical-Free"* — Persistent through the final scroll for kitchen, hair, and holistic wellness.

### 5. Farm & Mill Product Catalog
- Filterable by **All**, **Mara Chekku Oils**, and **Farm Produce**:
  - **Pure Mara Chekku Coconut Oil** (500 ml, 1 Litre, 5 Litre Can, 15 Litre Bulk Tin)
  - **Fresh Mature & Tender Coconuts** (Daily supply for homes, temples & retail)
  - **Fresh Banana Leaves / வாழை இலை** (Dining leaves for weddings, caterers & hotels)
  - **Farm-Fresh Bananas / வாழைப்பழம்** (Nendran, Poovan, Rasthali & Yelakki varieties)
  - **Banana Saplings / வாழை கன்றுகள்** (Disease-free tissue culture & sucker saplings)

### 6. B2B & Bulk Supply Showcase
- Dedicated commercial cards tailored for Marriage Caterers, Hotels & Restaurants, Temples & Institutions, and Retail Distributors.

### 7. Interactive Quick Enquiry Modal & Floating WhatsApp
- Modal allows visitors to toggle between **Retail (Home Use)** and **Bulk / Wholesale**, specify quantity, and dispatch pre-filled WhatsApp messages.
- Ambient pulsing WhatsApp button in brand green.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14+** | App Router, static site generation (`output: 'export'`) |
| **TypeScript** | Strict-safe data contracts and component interfaces |
| **Tailwind CSS** | Custom organic luxury design system |
| **Framer Motion** | Scroll progress hooks (`useScroll`, `useTransform`) and transitions |
| **HTML5 Canvas** | 60fps frame sequence rendering with DPR compensation |
| **Google Fonts** | *Plus Jakarta Sans* & *Noto Sans Tamil* |

---

## 📂 Project Structure

```
dhamodharan-website/
├── app/
│   ├── globals.css           # Pure white/ivory base, custom scrollbar, selection styles
│   ├── layout.tsx            # Google Fonts & SEO metadata
│   └── page.tsx              # Single-page orchestration
├── components/
│   ├── Navbar.tsx            # Glassmorphic navbar with custom palm leaf & oil drop logo
│   ├── HeroSection.tsx       # Scrollytelling hero container
│   ├── HeroBottleScroll.tsx  # High-DPI 235-frame HTML5 canvas engine
│   ├── HeroTextOverlays.tsx  # 4 synchronized story overlays with mobile split stage
│   ├── StorySection.tsx      # Generational farm heritage & family tradition
│   ├── ProcessSection.tsx    # 4-step traditional Mara Chekku process timeline
│   ├── ProductsSection.tsx   # Filterable product grid with custom SVG badges
│   ├── BulkSupplySection.tsx # B2B & Wholesale supply cards
│   ├── ContactSection.tsx    # Direct farm address, hours & WhatsApp form
│   ├── Footer.tsx            # Deep forest green 4-column footer
│   ├── EnquiryModal.tsx      # Retail vs Bulk interactive enquiry modal
│   └── FloatingWhatsApp.tsx  # Persistent floating WhatsApp support widget
├── data/
│   └── catalog.ts            # Typed catalog data, pack sizes & WhatsApp message generators
├── public/
│   └── images/
│       ├── first_look.webp   # Razor-sharp start frame (0.00 - 0.05)
│       ├── final_look.webp   # Razor-sharp end frame (0.95 - 1.00)
│       └── coconut-oil/      # 235 sequence frames (1.jpg to 235.jpg)
├── next.config.mjs           # Static export configuration
├── tailwind.config.ts        # Custom brand color definitions
├── tsconfig.json             # TypeScript compiler settings
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v18.17+` or `v20+`
- **npm** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/venkatesh281/dhamodharan-website.git
cd dhamodharan-website

# Install dependencies
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

### Production Build (Static HTML Export)

```bash
npm run build
```

This compiles a fully optimized, production-ready static export into the `/out` directory.

### Serving the Production Export

```bash
npx serve out -p 3000
```

---

## 🌐 Deployment

Because this project uses Next.js static export (`output: 'export'`), it can be hosted on any static hosting platform:

- **Vercel**: Connect the GitHub repository; Vercel automatically detects Next.js.
- **Netlify**: Set build command to `npm run build` and publish directory to `out`.
- **Cloudflare Pages**: Set build command to `npm run build` and output directory to `out`.
- **GitHub Pages**: Deploy the contents of the `out/` folder to `gh-pages` branch.

---

## 📞 Farm Contact & Orders

- **Contact Person**: T. Bala Murali
- **WhatsApp Orders**: [+91 96290 30400](https://wa.me/919629030400)
- **Direct Phone (Call Only - Not on WhatsApp)**: [+91 93454 85194](tel:+919345485194)
- **Email**: [tbalamurali07@gmail.com](mailto:tbalamurali07@gmail.com)
- **Address**: 4/323 A, Gandhiji Main Rd, Aathuppalam, Chinnakadai, Gandhiji Street, Paramakudi, Tamil Nadu 623707
- **Operating Hours**: Monday – Saturday: 7:00 AM – 7:00 PM (Wholesale & Retail farm gate pickups)

---

## 📄 License

Private & Proprietary — Dhamodharan Farms. All rights reserved.
