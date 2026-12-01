/* ==========================================================================
   NPN Dev — sample catalogue, store settings and seed data.
   Everything here is editable from the Admin area (changes are saved on top
   of this seed data, so this file stays the factory default).
   Prices are placeholders — replace them with your own before launch.
   ========================================================================== */

const LIFESTYLE = {
  hero: 'assets/hero-devices-1.png',
  desk: 'https://images.unsplash.com/photo-1547731030-cd126f44e9c5?auto=format&fit=crop&w=1200&q=80',
  workspace: 'https://images.unsplash.com/photo-1658126392415-811bf97e5d40?auto=format&fit=crop&w=1200&q=80',
  buds: 'https://images.unsplash.com/photo-1600375104627-c94c416deefa?auto=format&fit=crop&w=1200&q=80'
};

const BASE_CATEGORIES = [
  { slug: 'phones', name: 'Phones', blurb: 'Flagship, mid-range and budget smartphones', image: 'assets/phone-titanium-1.png' },
  { slug: 'laptops', name: 'Laptops', blurb: 'Ultrabooks, creator and gaming machines', image: 'https://images.unsplash.com/photo-1606248897732-2c5ffe759c04?auto=format&fit=crop&w=1200&q=80' },
  { slug: 'accessories', name: 'Accessories', blurb: 'Audio, power, storage and desk gear', image: 'https://images.unsplash.com/photo-1600375104627-c94c416deefa?auto=format&fit=crop&w=1200&q=80' }
];

const BASE_SETTINGS = {
  storeName: 'NPN Dev',
  tagline: 'Phones & laptops, done properly',
  currency: '$',
  supportEmail: 'support@npndev.com',
  supportPhone: '+1 (415) 555-0142',
  taxRate: 0.08,
  freeShippingOver: 500,
  address: '221 Market Street, Suite 900, San Francisco, CA 94105',
  paymentProvider: 'NPN Pay (card gateway)',
  paymentTestMode: true,
  acceptCards: true,
  acceptWallet: true,
  acceptBankTransfer: false,
  lowStockThreshold: 6
};

const BASE_SHIPPING = [
  { id: 'standard', name: 'Standard delivery', eta: '4–6 business days', price: 9.9, freeOver: 500 },
  { id: 'express', name: 'Express delivery', eta: '2–3 business days', price: 19.9, freeOver: 1500 },
  { id: 'nextday', name: 'Next business day', eta: 'Order before 3pm', price: 34.9, freeOver: 3000 }
];

const BASE_BANNER = {
  kicker: 'Spring tech drop — save up to 24%',
  title: 'Flagship phones and laptops, <em>without the guesswork</em>',
  subtitle: 'Genuine stock, full manufacturer warranty and next-day dispatch. Compare real specs, pick your variant and check out securely in under a minute.',
  ctaLabel: 'Shop now',
  ctaHref: 'shop.html',
  cta2Label: 'Today’s deals',
  cta2Href: 'shop.html?deals=1',
  image: 'assets/hero-devices-1.png',
  stat1: { value: '4.9/5', label: 'Average rating' },
  stat2: { value: '48h', label: 'Average delivery' },
  stat3: { value: '2 yr', label: 'Warranty included' }
};

/* ------------------------------------------------------------------ products */
const BASE_PRODUCTS = [
  {
    id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', brand: 'Apple', category: 'phones',
    price: 1099, compareAt: 1299, stock: 26, sku: 'NPN-APL-15PM', rating: 4.8, ratingCount: 412,
    featured: true, deal: true, bestseller: true, warranty: '2 years AppleCare eligible',
    description: 'The titanium flagship: a 6.7-inch ProMotion display, the A17 Pro chip and a 5x telephoto camera that shoots like a proper camera. Grade-A stock, sealed, with full warranty.',
    highlights: ['Aerospace-grade titanium frame, 221 g', 'A17 Pro chip with 6-core GPU', '48MP main + 5x telephoto + ultra-wide', 'USB-C with 10 Gbps transfers'],
    specs: { Display: '6.7" Super Retina XDR, 120Hz', Chip: 'A17 Pro', Camera: '48MP + 12MP 5x + 12MP UW', Battery: 'Up to 29h video playback', Storage: '256GB / 512GB / 1TB', Weight: '221 g' },
    variants: { colour: ['Natural Titanium', 'Blue Titanium', 'Black Titanium'], storage: ['256GB', '512GB', '1TB'] },
    priceDelta: { storage: { '256GB': 0, '512GB': 120, '1TB': 320 } },
    images: ['assets/phone-titanium-1.png', LIFESTYLE.hero, LIFESTYLE.desk]
  },
  {
    id: 'galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'phones',
    price: 1199, compareAt: 1419, stock: 18, sku: 'NPN-SAM-S24U', rating: 4.7, ratingCount: 338,
    featured: true, deal: true, bestseller: true, warranty: '2 years manufacturer warranty',
    description: 'A 6.8-inch flat AMOLED powerhouse with a built-in S Pen, 200MP camera and Galaxy AI tools for translation, search and photo editing.',
    highlights: ['Built-in S Pen with 2.8ms latency', '200MP wide + 5x periscope telephoto', 'Titanium frame, Gorilla Armor glass', '7 years of OS and security updates'],
    specs: { Display: '6.8" QHD+ Dynamic AMOLED 2X, 120Hz', Chip: 'Snapdragon 8 Gen 3 for Galaxy', Camera: '200MP + 50MP 5x + 10MP 3x + 12MP UW', Battery: '5000 mAh, 45W fast charge', Storage: '256GB / 512GB / 1TB', Weight: '232 g' },
    variants: { colour: ['Titanium Black', 'Titanium Grey', 'Titanium Violet'], storage: ['256GB', '512GB', '1TB'] },
    priceDelta: { storage: { '256GB': 0, '512GB': 100, '1TB': 260 } },
    images: ['assets/phone-stylus-1.png', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'pixel-8-pro', name: 'Google Pixel 8 Pro', brand: 'Google', category: 'phones',
    price: 899, compareAt: 1099, stock: 14, sku: 'NPN-GOO-P8P', rating: 4.6, ratingCount: 265,
    featured: true, deal: true, bestseller: false, warranty: '2 years manufacturer warranty',
    description: 'The camera-first Android flagship. Tensor G3 powers Magic Editor, Best Take and real-time call translation, with seven years of updates.',
    highlights: ['50MP main + 48MP telephoto with 5x zoom', 'Tensor G3 with on-device AI', 'Super Res Zoom up to 30x', '7 years of feature and security updates'],
    specs: { Display: '6.7" Super Actua LTPO, 120Hz', Chip: 'Google Tensor G3', Camera: '50MP + 48MP UW + 48MP 5x', Battery: '5050 mAh, 30W wired', Storage: '128GB / 256GB / 512GB', Weight: '213 g' },
    variants: { colour: ['Porcelain', 'Obsidian', 'Bay Blue'], storage: ['128GB', '256GB', '512GB'] },
    priceDelta: { storage: { '128GB': 0, '256GB': 80, '512GB': 200 } },
    images: ['assets/phone-camerabar-1.png', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'oneplus-12', name: 'OnePlus 12', brand: 'OnePlus', category: 'phones',
    price: 799, compareAt: 899, stock: 21, sku: 'NPN-OPL-12', rating: 4.5, ratingCount: 187,
    featured: false, deal: true, bestseller: true, warranty: '2 years manufacturer warranty',
    description: 'Flagship performance at a fair price: Snapdragon 8 Gen 3, a 120Hz ProXDR panel and 100W SUPERVOOC charging that refills the battery in 26 minutes.',
    highlights: ['100W wired + 50W wireless charging', 'Hasselblad-tuned triple camera', '4500-nit peak brightness display', '16GB RAM configuration available'],
    specs: { Display: '6.82" 2K ProXDR LTPO, 120Hz', Chip: 'Snapdragon 8 Gen 3', Camera: '50MP + 64MP 3x + 48MP UW', Battery: '5400 mAh, 100W', Storage: '256GB / 512GB', Weight: '220 g' },
    variants: { colour: ['Silky Black', 'Flowy Emerald'], storage: ['256GB', '512GB'] },
    priceDelta: { storage: { '256GB': 0, '512GB': 90 } },
    images: ['assets/phone-green-1.png', LIFESTYLE.hero, LIFESTYLE.desk]
  },
  {
    id: 'xiaomi-14', name: 'Xiaomi 14', brand: 'Xiaomi', category: 'phones',
    price: 749, compareAt: 899, stock: 9, sku: 'NPN-XIA-14', rating: 4.5, ratingCount: 142,
    featured: false, deal: true, bestseller: false, warranty: '2 years manufacturer warranty',
    description: 'A compact Leica-tuned flagship with the fastest Snapdragon 8 Gen 3 tuning on the market and a genuinely pocketable 6.36-inch body.',
    highlights: ['Leica Summilux optical lenses', 'Compact 6.36" 1.5K AMOLED', '90W HyperCharge in the box', 'IP68 water resistance'],
    specs: { Display: '6.36" 1.5K AMOLED, 120Hz', Chip: 'Snapdragon 8 Gen 3', Camera: '50MP Leica x3 lenses', Battery: '4610 mAh, 90W', Storage: '256GB / 512GB', Weight: '193 g' },
    variants: { colour: ['Jade Green', 'Black', 'White'], storage: ['256GB', '512GB'] },
    priceDelta: { storage: { '256GB': 0, '512GB': 70 } },
    images: ['assets/phone-lavender-1.png', LIFESTYLE.hero, LIFESTYLE.desk]
  },
  {
    id: 'galaxy-a55', name: 'Samsung Galaxy A55 5G', brand: 'Samsung', category: 'phones',
    price: 399, compareAt: 479, stock: 42, sku: 'NPN-SAM-A55', rating: 4.4, ratingCount: 321,
    featured: false, deal: false, bestseller: true, warranty: '2 years manufacturer warranty',
    description: 'The best-selling mid-ranger: a bright 120Hz Super AMOLED display, metal frame and four years of Android updates without the flagship price.',
    highlights: ['6.6" Super AMOLED, 120Hz', '50MP OIS main camera', '5000 mAh with 25W charging', '4 years OS + 5 years security updates'],
    specs: { Display: '6.6" FHD+ Super AMOLED, 120Hz', Chip: 'Exynos 1480', Camera: '50MP + 12MP UW + 5MP macro', Battery: '5000 mAh, 25W', Storage: '128GB / 256GB', Weight: '213 g' },
    variants: { colour: ['Awesome Navy', 'Awesome Iceblue', 'Awesome Lilac'], storage: ['128GB', '256GB'] },
    priceDelta: { storage: { '128GB': 0, '256GB': 50 } },
    images: ['https://images.unsplash.com/photo-1555234466-2c12c906a901?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.desk, LIFESTYLE.hero]
  },
  {
    id: 'macbook-air-13-m3', name: 'MacBook Air 13" (M3)', brand: 'Apple', category: 'laptops',
    price: 1049, compareAt: 1199, stock: 17, sku: 'NPN-APL-MBA13', rating: 4.9, ratingCount: 296,
    featured: true, deal: true, bestseller: true, warranty: '2 years AppleCare eligible',
    description: 'The everyday ultrabook: fanless, 1.24 kg, up to 18 hours of battery and an M3 chip that handles photo, code and design work without breaking a sweat.',
    highlights: ['M3 8-core CPU / 10-core GPU', 'Liquid Retina display, 500 nits', 'Up to 18 hours battery life', 'MagSafe, two Thunderbolt ports'],
    specs: { Display: '13.6" Liquid Retina, 2560x1664', Chip: 'Apple M3', Memory: '8GB / 16GB / 24GB unified', Storage: '256GB / 512GB / 1TB SSD', Battery: 'Up to 18 hours', Weight: '1.24 kg' },
    variants: { colour: ['Midnight', 'Starlight', 'Space Grey'], memory: ['8GB', '16GB', '24GB'], storage: ['256GB', '512GB', '1TB'] },
    priceDelta: { memory: { '8GB': 0, '16GB': 200, '24GB': 400 }, storage: { '256GB': 0, '512GB': 200, '1TB': 400 } },
    images: ['https://images.unsplash.com/photo-1547731030-cd126f44e9c5?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.desk]
  },
  {
    id: 'macbook-pro-14-m3-pro', name: 'MacBook Pro 14" (M3 Pro)', brand: 'Apple', category: 'laptops',
    price: 1899, compareAt: 2099, stock: 8, sku: 'NPN-APL-MBP14', rating: 4.9, ratingCount: 154,
    featured: true, deal: false, bestseller: false, warranty: '2 years AppleCare eligible',
    description: 'A studio in a backpack: the M3 Pro chip, a 120Hz Liquid Retina XDR display and a full port set with HDMI, SDXC and three Thunderbolt 4 ports.',
    highlights: ['M3 Pro 11-core CPU / 14-core GPU', 'Liquid Retina XDR, 1600 nits peak', 'Up to 18 hours battery life', 'HDMI, SDXC, MagSafe 3, 3x Thunderbolt 4'],
    specs: { Display: '14.2" Liquid Retina XDR, 120Hz', Chip: 'Apple M3 Pro', Memory: '18GB / 36GB unified', Storage: '512GB / 1TB / 2TB SSD', Battery: 'Up to 18 hours', Weight: '1.55 kg' },
    variants: { colour: ['Space Black', 'Silver'], memory: ['18GB', '36GB'], storage: ['512GB', '1TB', '2TB'] },
    priceDelta: { memory: { '18GB': 0, '36GB': 400 }, storage: { '512GB': 0, '1TB': 200, '2TB': 600 } },
    images: ['https://images.unsplash.com/photo-1606248897732-2c5ffe759c04?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'dell-xps-13-9340', name: 'Dell XPS 13 (9340)', brand: 'Dell', category: 'laptops',
    price: 1299, compareAt: 1499, stock: 12, sku: 'NPN-DEL-XPS13', rating: 4.6, ratingCount: 118,
    featured: false, deal: true, bestseller: false, warranty: '2 years onsite warranty',
    description: 'A machined-aluminium ultrabook with a borderless keyboard, invisible touchpad and Intel Core Ultra 7 efficiency for long working days.',
    highlights: ['Intel Core Ultra 7 155H', '13.4" InfinityEdge OLED option', 'CNC aluminium, 1.17 kg', 'Thunderbolt 4 x2 and microSD'],
    specs: { Display: '13.4" FHD+ InfinityEdge', Chip: 'Intel Core Ultra 7 155H', Memory: '16GB / 32GB LPDDR5', Storage: '512GB / 1TB SSD', Battery: 'Up to 14 hours', Weight: '1.17 kg' },
    variants: { colour: ['Platinum', 'Graphite'], memory: ['16GB', '32GB'], storage: ['512GB', '1TB'] },
    priceDelta: { memory: { '16GB': 0, '32GB': 250 }, storage: { '512GB': 0, '1TB': 180 } },
    images: ['https://images.unsplash.com/photo-1778157772414-427d5604a8d6?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'thinkpad-x1-carbon-g12', name: 'ThinkPad X1 Carbon Gen 12', brand: 'Lenovo', category: 'laptops',
    price: 1549, compareAt: 1799, stock: 6, sku: 'NPN-LEN-X1C12', rating: 4.7, ratingCount: 96,
    featured: false, deal: true, bestseller: false, warranty: '3 years Premier Support',
    description: 'The business standard: carbon-fibre chassis at 1.09 kg, the best keyboard on any laptop and MIL-STD tested reliability.',
    highlights: ['Intel Core Ultra 7 165U vPro', '1.09 kg carbon-fibre lid', 'MIL-STD-810H tested', '3 years Premier Support included'],
    specs: { Display: '14" WUXGA IPS, 400 nits', Chip: 'Intel Core Ultra 7 165U vPro', Memory: '16GB / 32GB LPDDR5x', Storage: '512GB / 1TB SSD', Battery: 'Up to 15 hours', Weight: '1.09 kg' },
    variants: { colour: ['Deep Black'], memory: ['16GB', '32GB'], storage: ['512GB', '1TB'] },
    priceDelta: { memory: { '16GB': 0, '32GB': 280 }, storage: { '512GB': 0, '1TB': 160 } },
    images: ['https://images.unsplash.com/photo-1720556405438-d67f0f9ecd44?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'rog-zephyrus-g14', name: 'ASUS ROG Zephyrus G14', brand: 'ASUS', category: 'laptops',
    price: 1699, compareAt: 1899, stock: 7, sku: 'NPN-ASU-G14', rating: 4.6, ratingCount: 88,
    featured: false, deal: false, bestseller: true, warranty: '2 years manufacturer warranty',
    description: 'A 1.5 kg gaming laptop with an OLED 120Hz panel, RTX 4070 graphics and a CNC aluminium unibody that does not scream gamer.',
    highlights: ['AMD Ryzen 9 8945HS + RTX 4070', '14" ROG Nebula OLED, 120Hz', '1.5 kg aluminium chassis', 'Tri-fan cooling with liquid metal'],
    specs: { Display: '14" ROG Nebula OLED, 120Hz', Chip: 'Ryzen 9 8945HS / RTX 4070', Memory: '16GB / 32GB LPDDR5x', Storage: '1TB SSD', Battery: 'Up to 9 hours', Weight: '1.5 kg' },
    variants: { colour: ['Platinum White', 'Eclipse Grey'], memory: ['16GB', '32GB'], storage: ['1TB', '2TB'] },
    priceDelta: { memory: { '16GB': 0, '32GB': 300 }, storage: { '1TB': 0, '2TB': 220 } },
    images: ['https://images.unsplash.com/photo-1571887277169-82173c524dca?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'hp-spectre-x360-14', name: 'HP Spectre x360 14', brand: 'HP', category: 'laptops',
    price: 1449, compareAt: 1649, stock: 10, sku: 'NPN-HP-SPX14', rating: 4.5, ratingCount: 74,
    featured: false, deal: false, bestseller: false, warranty: '2 years manufacturer warranty',
    description: 'A convertible 2-in-1 with a 2.8K OLED touchscreen, included rechargeable stylus and a gem-cut chassis that folds into a tablet.',
    highlights: ['2-in-1 convertible with 360° hinge', '2.8K OLED touch, 120Hz', 'Rechargeable MPP 2.0 stylus included', 'Intel Core Ultra 7 with NPU'],
    specs: { Display: '14" 2.8K OLED touch, 120Hz', Chip: 'Intel Core Ultra 7 155H', Memory: '16GB / 32GB LPDDR5', Storage: '1TB / 2TB SSD', Battery: 'Up to 13 hours', Weight: '1.4 kg' },
    variants: { colour: ['Nightfall Black', 'Slate Blue'], memory: ['16GB', '32GB'], storage: ['1TB', '2TB'] },
    priceDelta: { memory: { '16GB': 0, '32GB': 260 }, storage: { '1TB': 0, '2TB': 250 } },
    images: ['https://images.unsplash.com/photo-1658126392415-811bf97e5d40?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.workspace]
  },
  {
    id: 'airpods-pro-2', name: 'AirPods Pro (2nd gen, USB-C)', brand: 'Apple', category: 'accessories',
    price: 219, compareAt: 249, stock: 64, sku: 'NPN-APL-APP2', rating: 4.8, ratingCount: 522,
    featured: true, deal: false, bestseller: true, warranty: '1 year Apple warranty',
    description: 'Adaptive Audio, up to 2x more active noise cancellation than the previous generation and a USB-C case with speaker and lanyard loop.',
    highlights: ['Adaptive Audio with Transparency', 'Up to 6h listening, 30h with case', 'Personalised Spatial Audio', 'IP54 dust, sweat and water resistant'],
    specs: { Type: 'In-ear, active noise cancelling', Chip: 'Apple H2', Battery: '6h + 30h with case', Charging: 'USB-C, MagSafe, Qi', Water: 'IP54 case and buds', Controls: 'Touch + force sensor' },
    variants: { colour: ['White'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1600375104627-c94c416deefa?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.hero, LIFESTYLE.buds]
  },
  {
    id: 'galaxy-buds3-pro', name: 'Samsung Galaxy Buds3 Pro', brand: 'Samsung', category: 'accessories',
    price: 179, compareAt: 249, stock: 48, sku: 'NPN-SAM-B3P', rating: 4.5, ratingCount: 168,
    featured: false, deal: true, bestseller: false, warranty: '1 year manufacturer warranty',
    description: 'Blade-design buds with dual-driver audio, adaptive ANC and Galaxy AI live translation through your phone.',
    highlights: ['Dual-driver 24-bit Hi-Fi audio', 'Adaptive ANC with blade lights', 'Up to 6h + 20h with case', 'IP57 water resistance'],
    specs: { Type: 'In-ear, adaptive ANC', Driver: '10mm + 6.1mm dual', Battery: '6h + 20h with case', Charging: 'USB-C, wireless', Water: 'IP57', Controls: 'Pinch + swipe' },
    variants: { colour: ['Silver', 'White'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1648447267722-77cb7cf4c292?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.buds, LIFESTYLE.desk]
  },
  {
    id: 'anker-737-powerbank', name: 'Anker 737 Power Bank (24,000 mAh)', brand: 'Anker', category: 'accessories',
    price: 129, compareAt: 159, stock: 73, sku: 'NPN-ANK-737', rating: 4.7, ratingCount: 604,
    featured: false, deal: true, bestseller: true, warranty: '18 months Anker warranty',
    description: 'A 24,000 mAh 140W power bank that charges a MacBook Pro, a phone and earbuds at the same time — with a smart display for exact wattage.',
    highlights: ['140W total output, 100W single port', 'Charges laptops and phones together', 'Smart digital power display', 'Recharge to full in 52 minutes'],
    specs: { Capacity: '24,000 mAh / 86.4 Wh', Output: '140W max (USB-C x2, USB-A)', Display: 'Smart digital wattage screen', Recharge: '0–100% in 52 min', Weight: '630 g', Airline: 'FAA carry-on compliant' },
    variants: { colour: ['Black'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1564286027120-fb9716fb9bf9?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.desk, LIFESTYLE.hero]
  },
  {
    id: 'mx-master-3s', name: 'Logitech MX Master 3S', brand: 'Logitech', category: 'accessories',
    price: 99, compareAt: 119, stock: 88, sku: 'NPN-LOG-MX3S', rating: 4.8, ratingCount: 731,
    featured: false, deal: false, bestseller: true, warranty: '2 years manufacturer warranty',
    description: 'The quiet-click workhorse: an 8,000 DPI sensor that tracks on glass, MagSpeed electromagnetic scrolling and 70 days of battery.',
    highlights: ['8,000 DPI, tracks on glass', 'Quiet clicks, 90% less noise', 'MagSpeed scroll, 1,000 lines/sec', 'Pairs with 3 devices, USB-C charge'],
    specs: { Sensor: 'Darkfield 8,000 DPI', Battery: 'Up to 70 days', Connectivity: 'Bluetooth LE + Logi Bolt', Buttons: '7 programmable', Compatibility: 'macOS, Windows, Linux, iPadOS', Weight: '141 g' },
    variants: { colour: ['Graphite', 'Pale Grey'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1780515992772-d05ae0540928?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.desk, LIFESTYLE.workspace]
  },
  {
    id: 't7-shield-2tb', name: 'Samsung T7 Shield SSD 2TB', brand: 'Samsung', category: 'accessories',
    price: 189, compareAt: 239, stock: 35, sku: 'NPN-SAM-T7S2', rating: 4.7, ratingCount: 289,
    featured: false, deal: true, bestseller: false, warranty: '3 years manufacturer warranty',
    description: 'Portable NVMe speed in a rubberised shell: 1,050 MB/s transfers, IP65 dust and water resistance and a drop rating that survives a rucksack.',
    highlights: ['Up to 1,050 MB/s read speed', 'IP65 dust and water resistant', 'Rubberised, drop-tested shell', 'USB-C to C and C to A cables included'],
    specs: { Capacity: '2TB', Speed: '1,050 MB/s read, 1,000 MB/s write', Interface: 'USB 3.2 Gen 2 (10 Gbps)', Protection: 'IP65, 3 m drop tested', Compatibility: 'Windows, macOS, Android, consoles', Weight: '98 g' },
    variants: { colour: ['Black', 'Beige', 'Blue'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1592919671972-0e8d55457cb1?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.desk, LIFESTYLE.hero]
  },
  {
    id: 'keychron-k2-pro', name: 'Keychron K2 Pro Wireless Keyboard', brand: 'Keychron', category: 'accessories',
    price: 119, compareAt: 149, stock: 27, sku: 'NPN-KEY-K2P', rating: 4.6, ratingCount: 142,
    featured: false, deal: true, bestseller: false, warranty: '1 year manufacturer warranty',
    description: 'A 75% hot-swappable mechanical keyboard with gasket mounting, QMK/VIA remapping and three-way connectivity for Mac and Windows.',
    highlights: ['Hot-swappable, gasket mounted', 'QMK / VIA key remapping', 'Bluetooth 5.1, 2.4GHz and USB-C', '4000 mAh battery, Mac + Windows keys'],
    specs: { Layout: '75% (84 keys)', Switches: 'Keychron K Pro, hot-swappable', Connectivity: 'BT 5.1 / 2.4GHz / USB-C', Battery: '4000 mAh', Body: 'ABS with gasket mount', Weight: '795 g' },
    variants: { colour: ['Black', 'White'], switches: ['Brown (tactile)', 'Red (linear)', 'Blue (clicky)'] },
    priceDelta: {},
    images: ['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=80', LIFESTYLE.workspace, LIFESTYLE.desk]
  }
];

/* ------------------------------------------------------------------- reviews */
const BASE_REVIEWS = [
  { productId: 'iphone-15-pro-max', author: 'Marta R.', rating: 5, verified: true, date: '2025-03-12', title: 'Sealed box, arrived in two days', body: 'Exactly as described, sealed retail box and the invoice showed the warranty start date. The titanium finish is much nicer in person than on photos.' },
  { productId: 'iphone-15-pro-max', author: 'Daniel O.', rating: 4, verified: true, date: '2025-02-27', title: 'Superb camera, pricey storage', body: 'Upgraded from a 13 Pro — the 5x zoom is worth it. Only complaint is how much the 1TB option costs, but the 512GB is the sweet spot.' },
  { productId: 'galaxy-s24-ultra', author: 'Priya N.', rating: 5, verified: true, date: '2025-03-04', title: 'The S Pen still wins', body: 'Battery easily lasts a full day of calls and note-taking. Support answered my warranty question within an hour.' },
  { productId: 'galaxy-s24-ultra', author: 'Tom H.', rating: 4, verified: true, date: '2025-02-18', title: 'Great, big, heavy', body: 'Screen is gorgeous and the anti-reflective coating really works outdoors. It is a two-hand phone though.' },
  { productId: 'pixel-8-pro', author: 'Aisha K.', rating: 5, verified: true, date: '2025-03-09', title: 'Best photos straight out of the box', body: 'Night shots are unreal and Magic Editor has saved more than one group photo. Shipped next day with tracking.' },
  { productId: 'oneplus-12', author: 'Luis M.', rating: 5, verified: true, date: '2025-02-21', title: 'Charging speed is a lifestyle change', body: '100W means I basically stopped charging overnight. Screen is bright enough for direct sunlight.' },
  { productId: 'xiaomi-14', author: 'Hannah B.', rating: 4, verified: true, date: '2025-03-01', title: 'Compact and quick', body: 'Finally a small flagship. Leica colour science is lovely, though the software has more preinstalled apps than I like.' },
  { productId: 'galaxy-a55', author: 'Ryan P.', rating: 4, verified: true, date: '2025-02-14', title: 'Perfect for my teenager', body: 'Solid build, no lag in everyday apps and the price was the best I found with a real warranty.' },
  { productId: 'macbook-air-13-m3', author: 'Sofia L.', rating: 5, verified: true, date: '2025-03-15', title: 'Silent, cool and fast', body: 'Runs Xcode and Figma all day without a fan. Battery genuinely lasted a 14-hour travel day.' },
  { productId: 'macbook-air-13-m3', author: 'Ethan W.', rating: 5, verified: true, date: '2025-02-25', title: '16GB is the right call', body: 'Took the 16GB/512GB config as advised in the specs tab. Zero swap in normal use, and it is light enough to forget in a bag.' },
  { productId: 'macbook-pro-14-m3-pro', author: 'Nadia S.', rating: 5, verified: true, date: '2025-03-07', title: 'Colour-graded a feature film on it', body: 'The XDR display holds up for grading in a dark room and exports are fast. Heavy, but it is a workstation.' },
  { productId: 'dell-xps-13-9340', author: 'Owen C.', rating: 4, verified: true, date: '2025-02-19', title: 'Beautiful, a few quirks', body: 'Build quality is superb and it is whisper quiet. The invisible trackpad takes a week to get used to.' },
  { productId: 'thinkpad-x1-carbon-g12', author: 'Grace T.', rating: 5, verified: true, date: '2025-03-02', title: 'The keyboard is the reason', body: 'Typing 8 hours a day on this is a pleasure. Onsite warranty gave our IT team peace of mind.' },
  { productId: 'rog-zephyrus-g14', author: 'Marco D.', rating: 5, verified: true, date: '2025-02-11', title: 'OLED gaming on the move', body: 'Runs my library at high settings and stays surprisingly cool. Speakers are genuinely good too.' },
  { productId: 'hp-spectre-x360-14', author: 'Lena F.', rating: 4, verified: true, date: '2025-03-13', title: 'Great convertible', body: 'Folds flat for sketching and the stylus lives in the chassis. OLED panel is stunning.' },
  { productId: 'airpods-pro-2', author: 'Jacob R.', rating: 5, verified: true, date: '2025-03-11', title: 'Noise cancelling is on another level', body: 'Commuting on the subway is finally bearable. USB-C case means one cable for everything.' },
  { productId: 'galaxy-buds3-pro', author: 'Ivy Z.', rating: 4, verified: true, date: '2025-02-23', title: 'Great with a Galaxy phone', body: 'Live translate is genuinely useful. Fit took a bit of experimenting with the tips.' },
  { productId: 'anker-737-powerbank', author: 'Sam B.', rating: 5, verified: true, date: '2025-03-05', title: 'Charges my laptop at full speed', body: 'The wattage display is a nice touch and it topped up a MacBook Pro twice on a long-haul flight.' },
  { productId: 'mx-master-3s', author: 'Elena V.', rating: 5, verified: true, date: '2025-02-28', title: 'Bought a second one for the office', body: 'The scroll wheel ruins every other mouse for you. Quiet clicks are a bonus in shared spaces.' },
  { productId: 't7-shield-2tb', author: 'Kwame A.', rating: 5, verified: true, date: '2025-03-08', title: 'Fast and tough', body: 'Offloads a full card of RAW files in seconds. Survived being rained on at a shoot.' },
  { productId: 'keychron-k2-pro', author: 'Julia P.', rating: 4, verified: true, date: '2025-02-16', title: 'Excellent value', body: 'Hot-swap sockets let me try three switch types without buying a new board. Battery lasts weeks.' }
];

/* ------------------------------------------------------------------ coupons */
const BASE_COUPONS = [
  { code: 'NPN10', type: 'percent', value: 10, minSpend: 0, maxUses: 1000, uses: 214, expires: '2025-12-31', active: true },
  { code: 'WELCOME25', type: 'fixed', value: 25, minSpend: 500, maxUses: 500, uses: 88, expires: '2025-12-31', active: true },
  { code: 'FREESHIP', type: 'shipping', value: 0, minSpend: 0, maxUses: 0, uses: 402, expires: '2025-12-31', active: true },
  { code: 'TECH5', type: 'percent', value: 5, minSpend: 250, maxUses: 200, uses: 51, expires: '2025-10-31', active: true }
];

/* ------------------------------------------------------- seed orders (admin) */
const BASE_ORDERS = [
  { number: 'NPN-100482', email: 'marta.r@example.com', name: 'Marta Ruiz', date: '2025-03-15T09:24:00', status: 'Delivered', payment: 'Paid · Card', ship: 'Express delivery', tracking: 'NPNEU8841022', total: 1218.9, items: [{ id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max · 256GB · Natural Titanium', qty: 1, price: 1099 }], timeline: [{ label: 'Order placed', date: '15 Mar, 09:24' }, { label: 'Payment confirmed', date: '15 Mar, 09:25' }, { label: 'Packed & dispatched', date: '15 Mar, 16:10' }, { label: 'Delivered', date: '17 Mar, 11:02' }] },
  { number: 'NPN-100481', email: 'daniel.o@example.com', name: 'Daniel Okafor', date: '2025-03-14T18:02:00', status: 'Shipped', payment: 'Paid · Card', ship: 'Standard delivery', tracking: 'NPNEU8840987', total: 1088.9, items: [{ id: 'macbook-air-13-m3', name: 'MacBook Air 13" (M3) · 16GB · 512GB · Midnight', qty: 1, price: 1449 }], timeline: [{ label: 'Order placed', date: '14 Mar, 18:02' }, { label: 'Payment confirmed', date: '14 Mar, 18:03' }, { label: 'Packed & dispatched', date: '15 Mar, 08:40' }] },
  { number: 'NPN-100480', email: 'priya.n@example.com', name: 'Priya Nair', date: '2025-03-14T11:47:00', status: 'Processing', payment: 'Paid · Card', ship: 'Next business day', tracking: '', total: 1329.9, items: [{ id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra · 512GB · Titanium Black', qty: 1, price: 1299 }], timeline: [{ label: 'Order placed', date: '14 Mar, 11:47' }, { label: 'Payment confirmed', date: '14 Mar, 11:48' }] },
  { number: 'NPN-100479', email: 'aisha.k@example.com', name: 'Aisha Khan', date: '2025-03-13T15:31:00', status: 'Delivered', payment: 'Paid · Wallet', ship: 'Express delivery', tracking: 'NPNEU8840712', total: 989.9, items: [{ id: 'pixel-8-pro', name: 'Pixel 8 Pro · 256GB · Porcelain', qty: 1, price: 979 }], timeline: [{ label: 'Order placed', date: '13 Mar, 15:31' }, { label: 'Payment confirmed', date: '13 Mar, 15:32' }, { label: 'Delivered', date: '15 Mar, 10:15' }] },
  { number: 'NPN-100478', email: 'luis.m@example.com', name: 'Luis Moreno', date: '2025-03-13T08:12:00', status: 'Refunded', payment: 'Refunded · Card', ship: 'Standard delivery', tracking: 'NPNEU8840690', total: 888.9, items: [{ id: 'oneplus-12', name: 'OnePlus 12 · 256GB · Silky Black', qty: 1, price: 799 }], timeline: [{ label: 'Order placed', date: '13 Mar, 08:12' }, { label: 'Delivered', date: '16 Mar, 14:20' }, { label: 'Refund issued', date: '18 Mar, 09:05' }] },
  { number: 'NPN-100477', email: 'sofia.l@example.com', name: 'Sofia Lindqvist', date: '2025-03-12T19:55:00', status: 'Delivered', payment: 'Paid · Card', ship: 'Express delivery', tracking: 'NPNEU8840641', total: 1239.9, items: [{ id: 'macbook-air-13-m3', name: 'MacBook Air 13" (M3) · 8GB · 256GB · Starlight', qty: 1, price: 1049 }, { id: 'mx-master-3s', name: 'Logitech MX Master 3S · Graphite', qty: 1, price: 99 }], timeline: [{ label: 'Order placed', date: '12 Mar, 19:55' }, { label: 'Delivered', date: '14 Mar, 09:40' }] },
  { number: 'NPN-100476', email: 'marco.d@example.com', name: 'Marco De Luca', date: '2025-03-12T13:20:00', status: 'Shipped', payment: 'Paid · Card', ship: 'Standard delivery', tracking: 'NPNEU8840588', total: 1718.9, items: [{ id: 'rog-zephyrus-g14', name: 'ROG Zephyrus G14 · 32GB · 1TB', qty: 1, price: 1699 }], timeline: [{ label: 'Order placed', date: '12 Mar, 13:20' }, { label: 'Packed & dispatched', date: '13 Mar, 07:30' }] },
  { number: 'NPN-100475', email: 'grace.t@example.com', name: 'Grace Turner', date: '2025-03-11T10:05:00', status: 'Processing', payment: 'Pending · Bank transfer', ship: 'Standard delivery', tracking: '', total: 1568.9, items: [{ id: 'thinkpad-x1-carbon-g12', name: 'ThinkPad X1 Carbon Gen 12 · 32GB · 1TB', qty: 1, price: 1549 }], timeline: [{ label: 'Order placed', date: '11 Mar, 10:05' }] },
  { number: 'NPN-100474', email: 'elena.v@example.com', name: 'Elena Vogel', date: '2025-03-10T16:44:00', status: 'Delivered', payment: 'Paid · Card', ship: 'Express delivery', tracking: 'NPNEU8840401', total: 428.9, items: [{ id: 'airpods-pro-2', name: 'AirPods Pro (2nd gen) · White', qty: 1, price: 219 }, { id: 't7-shield-2tb', name: 'Samsung T7 Shield SSD 2TB · Black', qty: 1, price: 189 }], timeline: [{ label: 'Order placed', date: '10 Mar, 16:44' }, { label: 'Delivered', date: '12 Mar, 12:30' }] },
  { number: 'NPN-100473', email: 'kwame.a@example.com', name: 'Kwame Asante', date: '2025-03-09T12:11:00', status: 'Delivered', payment: 'Paid · Card', ship: 'Standard delivery', tracking: 'NPNEU8840332', total: 299.9, items: [{ id: 'anker-737-powerbank', name: 'Anker 737 Power Bank · Black', qty: 1, price: 129 }, { id: 'keychron-k2-pro', name: 'Keychron K2 Pro · Black · Brown', qty: 1, price: 119 }], timeline: [{ label: 'Order placed', date: '9 Mar, 12:11' }, { label: 'Delivered', date: '11 Mar, 15:05' }] },
  { number: 'NPN-100472', email: 'ryan.p@example.com', name: 'Ryan Patel', date: '2025-03-08T09:32:00', status: 'Cancelled', payment: 'Voided · Card', ship: 'Standard delivery', tracking: '', total: 449.9, items: [{ id: 'galaxy-a55', name: 'Galaxy A55 5G · 256GB · Awesome Navy', qty: 1, price: 449 }], timeline: [{ label: 'Order placed', date: '8 Mar, 09:32' }, { label: 'Cancelled by customer', date: '8 Mar, 10:02' }] },
  { number: 'NPN-100471', email: 'nadia.s@example.com', name: 'Nadia Salim', date: '2025-03-07T14:18:00', status: 'Delivered', payment: 'Paid · Card', ship: 'Next business day', tracking: 'NPNEU8840201', total: 2008.9, items: [{ id: 'macbook-pro-14-m3-pro', name: 'MacBook Pro 14" (M3 Pro) · 36GB · 1TB', qty: 1, price: 1899 }], timeline: [{ label: 'Order placed', date: '7 Mar, 14:18' }, { label: 'Delivered', date: '8 Mar, 09:20' }] }
];

/* ---------------------------------------------------------------- customers */
const BASE_CUSTOMERS = [
  { id: 'c1', name: 'Marta Ruiz', email: 'marta.r@example.com', orders: 4, spend: 4382.4, joined: '2023-06-14', segment: 'VIP' },
  { id: 'c2', name: 'Daniel Okafor', email: 'daniel.o@example.com', orders: 3, spend: 3107.8, joined: '2023-09-02', segment: 'Repeat' },
  { id: 'c3', name: 'Priya Nair', email: 'priya.n@example.com', orders: 2, spend: 2419.7, joined: '2024-01-21', segment: 'Repeat' },
  { id: 'c4', name: 'Aisha Khan', email: 'aisha.k@example.com', orders: 5, spend: 5120.5, joined: '2022-11-08', segment: 'VIP' },
  { id: 'c5', name: 'Luis Moreno', email: 'luis.m@example.com', orders: 1, spend: 888.9, joined: '2025-02-27', segment: 'New' },
  { id: 'c6', name: 'Sofia Lindqvist', email: 'sofia.l@example.com', orders: 6, spend: 6890.2, joined: '2022-04-19', segment: 'VIP' },
  { id: 'c7', name: 'Marco De Luca', email: 'marco.d@example.com', orders: 2, spend: 3408.8, joined: '2024-05-30', segment: 'Repeat' },
  { id: 'c8', name: 'Grace Turner', email: 'grace.t@example.com', orders: 1, spend: 1568.9, joined: '2025-03-01', segment: 'New' },
  { id: 'c9', name: 'Elena Vogel', email: 'elena.v@example.com', orders: 3, spend: 1188.4, joined: '2023-12-12', segment: 'Repeat' },
  { id: 'c10', name: 'Kwame Asante', email: 'kwame.a@example.com', orders: 2, spend: 704.8, joined: '2024-08-24', segment: 'Repeat' }
];

/* ------------------------------------------------------------ admin accounts */
const BASE_STAFF = [
  { id: 's1', name: 'Nadia Petrova', email: 'owner@npndev.com', role: 'owner', lastLogin: '2025-03-16T08:12:00' },
  { id: 's2', name: 'Ben Carter', email: 'manager@npndev.com', role: 'manager', lastLogin: '2025-03-15T17:40:00' },
  { id: 's3', name: 'Zoe Alvarez', email: 'support@npndev.com', role: 'support', lastLogin: '2025-03-16T09:02:00' }
];

const ROLE_PERMISSIONS = {
  owner: { label: 'Owner', desc: 'Full access: analytics, catalogue, orders, refunds, customers, marketing, content and settings.', can: ['analytics', 'products', 'categories', 'orders', 'refunds', 'customers', 'coupons', 'content', 'settings', 'staff'] },
  manager: { label: 'Manager', desc: 'Runs day-to-day trading: catalogue, pricing, orders, tracking, refunds and discounts.', can: ['analytics', 'products', 'categories', 'orders', 'refunds', 'customers', 'coupons', 'content'] },
  support: { label: 'Support', desc: 'Read-only analytics and customer records, can update order status and tracking numbers.', can: ['analytics', 'orders', 'customers'] }
};

const BASE_CONTENT = [
  { id: 'pg1', key: 'About NPN Dev', page: 'Home', status: 'Published', updated: '2025-03-14', body: 'NPN Dev supplies genuine phones and laptops with a two-year warranty, next-day dispatch and a real person on support.' },
  { id: 'pg2', key: 'Delivery & returns', page: 'Footer / Legal', status: 'Published', updated: '2025-03-10', body: 'Free standard delivery over $500. 30-day returns on unused items in original packaging.' },
  { id: 'pg3', key: 'Warranty policy', page: 'Product pages', status: 'Published', updated: '2025-02-28', body: 'All devices ship with the full manufacturer warranty plus NPN Dev’s own 30-day dead-on-arrival cover.' },
  { id: 'pg4', key: 'Spring trade-in offer', page: 'Home banner', status: 'Draft', updated: '2025-03-16', body: 'Trade in any working phone from the last four years and get up to $320 off a flagship.' }
];
