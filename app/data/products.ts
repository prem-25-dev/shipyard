export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  emoji: string;
  color: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 129,
    category: "Footwear",
    tagline: "Light on your feet. Ready for anywhere.",
    description:
      "A cushioned everyday runner with a breathable knit upper and a springy sole for comfortable miles, wherever the day takes you.",
    emoji: "👟",
    color: "#dce9de",
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    price: 149,
    category: "Footwear",
    tagline: "Find your own way out there.",
    description:
      "Confident grip and a protective toe make this trail shoe a dependable partner on rocky paths and winding forest tracks.",
    emoji: "🥾",
    color: "#e7dfd0",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    price: 89,
    category: "Audio",
    tagline: "A little space for your soundtrack.",
    description:
      "Wireless earbuds with clear, balanced sound, comfortable all-day fit, and a pocket-sized charging case.",
    emoji: "🎧",
    color: "#e5ddf0",
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    price: 59,
    category: "Audio",
    tagline: "Good sound goes wherever you do.",
    description:
      "A compact Bluetooth speaker with room-filling sound, a handy carry loop, and enough battery for a full day out.",
    emoji: "🔊",
    color: "#f0e2d1",
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    price: 199,
    category: "Wearables",
    tagline: "Keep your day in good rhythm.",
    description:
      "A clean, easy-to-read smartwatch for tracking movement, checking notifications, and keeping your everyday plans close.",
    emoji: "⌚",
    color: "#f1dce0",
  },
  {
    id: "focus-band",
    name: "Focus Band",
    price: 69,
    category: "Wearables",
    tagline: "The essentials, without the noise.",
    description:
      "A lightweight fitness band that keeps an eye on your activity and sleep, with a battery that lasts through the week.",
    emoji: "📿",
    color: "#d8e9e5",
  },
  {
    id: "power-brick",
    name: "Power Brick",
    price: 49,
    category: "Accessories",
    tagline: "A little extra charge for the road.",
    description:
      "A portable high-capacity battery with fast USB-C charging, ready to keep your favorite devices powered on long days.",
    emoji: "🔋",
    color: "#dce1f0",
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    price: 119,
    category: "Accessories",
    tagline: "Keep the best bits in the frame.",
    description:
      "A tiny, durable action camera that clips onto your kit, so capturing a spontaneous moment is always easy.",
    emoji: "📷",
    color: "#f0ded7",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
