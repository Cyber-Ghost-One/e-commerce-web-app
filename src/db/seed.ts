import "dotenv/config";
import { db, pool } from "./index";
import { products } from "./schema";
import { sql } from "drizzle-orm";

type SeedProduct = {
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  brand: string;
  image: string;
  colors: string[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  popularity: number;
  isFeatured?: boolean;
  isNew?: boolean;
};

const img = (name: string) => `/images/products/${name}`;

const seedProducts: SeedProduct[] = [
  // Electronics - headphones
  {
    slug: "aurora-wireless-headphones",
    title: "Aurora Wireless Headphones",
    description:
      "Immerse yourself in studio-quality sound with the Aurora Wireless Headphones. Featuring adaptive noise cancellation, 40-hour battery life, and plush memory-foam ear cups for all-day comfort.",
    price: 179.99,
    compareAtPrice: 229.99,
    category: "Electronics",
    brand: "Nimbus Audio",
    image: img("audio-headphones.jpg"),
    colors: ["Midnight Black", "Cloud White", "Slate Blue"],
    sizes: [],
    rating: 4.8,
    reviewCount: 342,
    stock: 64,
    popularity: 980,
    isFeatured: true,
    isNew: true,
  },
  {
    slug: "pulse-studio-headphones",
    title: "Pulse Studio Headphones",
    description:
      "Professional-grade over-ear headphones tuned for accurate bass and crisp highs. Foldable design with a detachable braided cable, perfect for producers and audiophiles alike.",
    price: 129.5,
    category: "Electronics",
    brand: "Nimbus Audio",
    image: img("audio-headphones.jpg"),
    colors: ["Graphite", "Rose Gold"],
    sizes: [],
    rating: 4.5,
    reviewCount: 198,
    stock: 41,
    popularity: 620,
  },
  {
    slug: "echo-lite-headphones",
    title: "Echo Lite On-Ear Headphones",
    description:
      "Lightweight on-ear headphones with a compact travel case, built-in mic for calls, and a battery that lasts up to 24 hours on a single charge.",
    price: 79.0,
    compareAtPrice: 99.0,
    category: "Electronics",
    brand: "Echo",
    image: img("audio-headphones.jpg"),
    colors: ["Charcoal", "Ivory"],
    sizes: [],
    rating: 4.2,
    reviewCount: 87,
    stock: 120,
    popularity: 410,
  },
  // Footwear - sneakers
  {
    slug: "strider-pro-running-shoes",
    title: "Strider Pro Running Shoes",
    description:
      "Engineered for speed and comfort, the Strider Pro features responsive foam cushioning, breathable knit uppers, and a durable rubber outsole for any terrain.",
    price: 134.0,
    compareAtPrice: 160.0,
    category: "Footwear",
    brand: "Velocity",
    image: img("footwear-sneaker.jpg"),
    colors: ["Volt Green", "Storm Grey", "Coral"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    rating: 4.7,
    reviewCount: 512,
    stock: 88,
    popularity: 1100,
    isFeatured: true,
  },
  {
    slug: "urban-walk-sneakers",
    title: "Urban Walk Everyday Sneakers",
    description:
      "A versatile everyday sneaker with a minimalist silhouette, cushioned insole, and premium canvas construction that pairs with any outfit.",
    price: 89.99,
    category: "Footwear",
    brand: "Velocity",
    image: img("footwear-sneaker.jpg"),
    colors: ["Classic White", "Black"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    rating: 4.4,
    reviewCount: 265,
    stock: 150,
    popularity: 730,
    isNew: true,
  },
  {
    slug: "trailblazer-hiking-sneakers",
    title: "Trailblazer Hiking Sneakers",
    description:
      "Rugged yet lightweight hiking sneakers with reinforced toe caps, aggressive grip lugs, and a water-resistant upper for all-weather adventures.",
    price: 149.0,
    category: "Footwear",
    brand: "Trailhead",
    image: img("footwear-sneaker.jpg"),
    colors: ["Moss Green", "Clay Brown"],
    sizes: ["7", "8", "9", "10", "11", "12", "13"],
    rating: 4.6,
    reviewCount: 143,
    stock: 55,
    popularity: 540,
  },
  // Wearables - smartwatch
  {
    slug: "pulse-fit-smartwatch",
    title: "Pulse Fit Smartwatch",
    description:
      "Track your health around the clock with heart-rate monitoring, GPS, sleep tracking, and a vibrant always-on AMOLED display. Water resistant up to 50m.",
    price: 199.99,
    compareAtPrice: 249.99,
    category: "Wearables",
    brand: "Nimbus",
    image: img("wearable-smartwatch.jpg"),
    colors: ["Onyx", "Silver", "Rose Gold"],
    sizes: ["S/M", "M/L"],
    rating: 4.6,
    reviewCount: 421,
    stock: 73,
    popularity: 990,
    isFeatured: true,
    isNew: true,
  },
  {
    slug: "orbit-classic-smartwatch",
    title: "Orbit Classic Smartwatch",
    description:
      "A timeless round-face smartwatch blending analog aesthetics with smart notifications, contactless payments, and a week-long battery life.",
    price: 159.0,
    category: "Wearables",
    brand: "Orbit",
    image: img("wearable-smartwatch.jpg"),
    colors: ["Gunmetal", "Champagne"],
    sizes: ["One Size"],
    rating: 4.3,
    reviewCount: 176,
    stock: 60,
    popularity: 480,
  },
  {
    slug: "kids-explorer-smartwatch",
    title: "Kids Explorer Smartwatch",
    description:
      "A durable, kid-friendly smartwatch with GPS location sharing, SOS calling, and fun customizable watch faces to keep young explorers safe and connected.",
    price: 69.99,
    category: "Wearables",
    brand: "Orbit",
    image: img("wearable-smartwatch.jpg"),
    colors: ["Sky Blue", "Bubblegum Pink"],
    sizes: ["One Size"],
    rating: 4.1,
    reviewCount: 64,
    stock: 95,
    popularity: 310,
  },
  // Bags
  {
    slug: "wanderer-leather-backpack",
    title: "Wanderer Leather Backpack",
    description:
      "Handcrafted from full-grain leather, the Wanderer Backpack offers a padded 15-inch laptop sleeve, brass hardware, and a timeless silhouette that ages beautifully.",
    price: 189.0,
    compareAtPrice: 220.0,
    category: "Bags",
    brand: "Heritage & Co.",
    image: img("bag-backpack.jpg"),
    colors: ["Cognac", "Espresso"],
    sizes: [],
    rating: 4.9,
    reviewCount: 289,
    stock: 34,
    popularity: 870,
    isFeatured: true,
  },
  {
    slug: "commuter-daypack",
    title: "Commuter Daypack",
    description:
      "A sleek, weatherproof daypack with anti-theft zippers, a dedicated tech organizer, and ergonomic straps designed for the modern commute.",
    price: 74.5,
    category: "Bags",
    brand: "Heritage & Co.",
    image: img("bag-backpack.jpg"),
    colors: ["Jet Black", "Navy"],
    sizes: [],
    rating: 4.5,
    reviewCount: 201,
    stock: 112,
    popularity: 640,
    isNew: true,
  },
  {
    slug: "summit-travel-backpack",
    title: "Summit 40L Travel Backpack",
    description:
      "Carry-on friendly travel backpack with a clamshell opening, compression straps, and a hidden passport pocket — built for the frequent adventurer.",
    price: 129.0,
    category: "Bags",
    brand: "Trailhead",
    image: img("bag-backpack.jpg"),
    colors: ["Forest Green", "Charcoal"],
    sizes: ["40L"],
    rating: 4.7,
    reviewCount: 158,
    stock: 47,
    popularity: 590,
  },
  // Eyewear
  {
    slug: "horizon-aviator-sunglasses",
    title: "Horizon Aviator Sunglasses",
    description:
      "Classic aviator frames with polarized UV400 lenses and lightweight titanium arms for a comfortable, glare-free view of the horizon.",
    price: 94.0,
    compareAtPrice: 120.0,
    category: "Eyewear",
    brand: "Solace",
    image: img("eyewear-sunglasses.jpg"),
    colors: ["Gold/Green", "Black/Grey"],
    sizes: [],
    rating: 4.6,
    reviewCount: 233,
    stock: 80,
    popularity: 700,
    isFeatured: true,
  },
  {
    slug: "retro-round-sunglasses",
    title: "Retro Round Sunglasses",
    description:
      "Vintage-inspired round frames crafted from durable acetate, paired with scratch-resistant polarized lenses for everyday sun protection.",
    price: 68.0,
    category: "Eyewear",
    brand: "Solace",
    image: img("eyewear-sunglasses.jpg"),
    colors: ["Tortoise", "Matte Black"],
    sizes: [],
    rating: 4.3,
    reviewCount: 121,
    stock: 96,
    popularity: 430,
    isNew: true,
  },
  {
    slug: "sport-wrap-sunglasses",
    title: "Sport Wrap Sunglasses",
    description:
      "Engineered for performance, these wraparound sunglasses feature a secure grip, impact-resistant lenses, and anti-fog coating for high-intensity activity.",
    price: 54.0,
    category: "Eyewear",
    brand: "Velocity",
    image: img("eyewear-sunglasses.jpg"),
    colors: ["Volt Yellow", "Stealth Black"],
    sizes: [],
    rating: 4.2,
    reviewCount: 76,
    stock: 130,
    popularity: 280,
  },
  // Beauty
  {
    slug: "radiance-skincare-set",
    title: "Radiance Glow Skincare Set",
    description:
      "A 4-piece skincare ritual featuring vitamin C serum, hydrating toner, nourishing moisturizer, and gentle cleanser for radiant, healthy-looking skin.",
    price: 89.0,
    compareAtPrice: 110.0,
    category: "Beauty",
    brand: "Lumière",
    image: img("beauty-skincare.jpg"),
    colors: [],
    sizes: ["Travel", "Full Size"],
    rating: 4.8,
    reviewCount: 356,
    stock: 70,
    popularity: 910,
    isFeatured: true,
    isNew: true,
  },
  {
    slug: "hydra-boost-serum",
    title: "Hydra Boost Hyaluronic Serum",
    description:
      "A lightweight, fast-absorbing serum packed with hyaluronic acid to deliver deep hydration and a dewy, plump complexion.",
    price: 32.0,
    category: "Beauty",
    brand: "Lumière",
    image: img("beauty-skincare.jpg"),
    colors: [],
    sizes: ["30ml", "50ml"],
    rating: 4.6,
    reviewCount: 214,
    stock: 140,
    popularity: 520,
  },
  {
    slug: "calm-clay-mask",
    title: "Calm Clay Purifying Mask",
    description:
      "A mineral-rich clay mask that draws out impurities, minimizes pores, and leaves skin feeling soft, balanced, and refreshed.",
    price: 24.5,
    category: "Beauty",
    brand: "Lumière",
    image: img("beauty-skincare.jpg"),
    colors: [],
    sizes: ["100ml"],
    rating: 4.4,
    reviewCount: 98,
    stock: 105,
    popularity: 360,
  },
  // Fitness
  {
    slug: "zenflex-yoga-mat",
    title: "ZenFlex Pro Yoga Mat",
    description:
      "An extra-thick, non-slip yoga mat made from eco-friendly TPE material, offering superior cushioning and grip for every practice.",
    price: 49.99,
    compareAtPrice: 65.0,
    category: "Fitness",
    brand: "Trailhead",
    image: img("fitness-yoga.jpg"),
    colors: ["Sage Green", "Sunset Coral", "Charcoal"],
    sizes: ["6mm", "8mm"],
    rating: 4.7,
    reviewCount: 302,
    stock: 90,
    popularity: 760,
    isFeatured: true,
  },
  {
    slug: "core-resistance-bands",
    title: "Core Resistance Bands Set",
    description:
      "A set of 5 progressive resistance bands with a carrying pouch and workout guide — perfect for strength training anywhere.",
    price: 27.0,
    category: "Fitness",
    brand: "Trailhead",
    image: img("fitness-yoga.jpg"),
    colors: ["Multicolor"],
    sizes: ["Set of 5"],
    rating: 4.5,
    reviewCount: 187,
    stock: 160,
    popularity: 470,
    isNew: true,
  },
  {
    slug: "balance-foam-roller",
    title: "Balance Deep-Tissue Foam Roller",
    description:
      "High-density foam roller designed for myofascial release, muscle recovery, and improved flexibility after intense workouts.",
    price: 34.0,
    category: "Fitness",
    brand: "Trailhead",
    image: img("fitness-yoga.jpg"),
    colors: ["Black", "Blue"],
    sizes: ["13in", "18in"],
    rating: 4.3,
    reviewCount: 92,
    stock: 78,
    popularity: 320,
  },
  // Speakers
  {
    slug: "boombeat-portable-speaker",
    title: "BoomBeat Portable Speaker",
    description:
      "A rugged, waterproof Bluetooth speaker delivering room-filling 360° sound with 20 hours of battery life and built-in party lights.",
    price: 89.99,
    compareAtPrice: 110.0,
    category: "Speakers",
    brand: "Nimbus Audio",
    image: img("audio-speaker.jpg"),
    colors: ["Jet Black", "Ocean Blue", "Sunset Red"],
    sizes: [],
    rating: 4.6,
    reviewCount: 264,
    stock: 66,
    popularity: 680,
    isNew: true,
  },
  {
    slug: "mini-groove-speaker",
    title: "Mini Groove Speaker",
    description:
      "Pocket-sized but powerful, the Mini Groove packs surprisingly rich bass into a compact, splash-proof design perfect for on-the-go listening.",
    price: 39.0,
    category: "Speakers",
    brand: "Nimbus Audio",
    image: img("audio-speaker.jpg"),
    colors: ["Coral", "Slate"],
    sizes: [],
    rating: 4.2,
    reviewCount: 133,
    stock: 145,
    popularity: 390,
  },
  {
    slug: "home-hub-smart-speaker",
    title: "Home Hub Smart Speaker",
    description:
      "A voice-controlled smart speaker with rich stereo sound, smart home integration, and an elegant fabric-wrapped design for any room.",
    price: 119.0,
    category: "Speakers",
    brand: "Nimbus Audio",
    image: img("audio-speaker.jpg"),
    colors: ["Charcoal", "Cream"],
    sizes: [],
    rating: 4.5,
    reviewCount: 176,
    stock: 52,
    popularity: 610,
  },
];

async function main() {
  console.log("Seeding products...");
  await db.execute(sql`truncate table ${products} restart identity cascade`);

  for (const p of seedProducts) {
    await db.insert(products).values({
      slug: p.slug,
      title: p.title,
      description: p.description,
      price: p.price.toFixed(2),
      compareAtPrice: p.compareAtPrice ? p.compareAtPrice.toFixed(2) : null,
      category: p.category,
      brand: p.brand,
      images: [p.image],
      colors: p.colors,
      sizes: p.sizes,
      rating: p.rating.toFixed(1),
      reviewCount: p.reviewCount,
      stock: p.stock,
      popularity: p.popularity,
      isFeatured: p.isFeatured ?? false,
      isNew: p.isNew ?? false,
    });
  }

  console.log(`Seeded ${seedProducts.length} products.`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
