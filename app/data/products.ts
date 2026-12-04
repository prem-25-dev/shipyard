export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  tagline: string;
  description: string;
  rating: number;
  color: string;
  image: string;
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
    rating: 4.8,
    color: "#dce9de",
    image: "/products/wave-runner.svg",
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    price: 149,
    category: "Footwear",
    tagline: "Find your own way out there.",
    description:
      "Confident grip and a protective toe make this trail shoe a dependable partner on rocky paths and winding forest tracks.",
    rating: 4.7,
    color: "#e7dfd0",
    image: "/products/trail-blazer.svg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    price: 89,
    category: "Audio",
    tagline: "A little space for your soundtrack.",
    description:
      "Wireless earbuds with clear, balanced sound, comfortable all-day fit, and a pocket-sized charging case.",
    rating: 4.6,
    color: "#e5ddf0",
    image: "/products/pulse-buds.svg",
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    price: 59,
    category: "Audio",
    tagline: "Good sound goes wherever you do.",
    description:
      "A compact Bluetooth speaker with room-filling sound, a handy carry loop, and enough battery for a full day out.",
    rating: 4.5,
    color: "#f0e2d1",
    image: "/products/echo-speaker.svg",
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    price: 199,
    category: "Wearables",
    tagline: "Keep your day in good rhythm.",
    description:
      "A clean, easy-to-read smartwatch for tracking movement, checking notifications, and keeping your everyday plans close.",
    rating: 4.9,
    color: "#f1dce0",
    image: "/products/time-keeper.svg",
  },
  {
    id: "focus-band",
    name: "Focus Band",
    price: 69,
    category: "Wearables",
    tagline: "The essentials, without the noise.",
    description:
      "A lightweight fitness band that keeps an eye on your activity and sleep, with a battery that lasts through the week.",
    rating: 4.4,
    color: "#d8e9e5",
    image: "/products/focus-band.svg",
  },
  {
    id: "power-brick",
    name: "Power Brick",
    price: 49,
    category: "Accessories",
    tagline: "A little extra charge for the road.",
    description:
      "A portable high-capacity battery with fast USB-C charging, ready to keep your favorite devices powered on long days.",
    rating: 4.6,
    color: "#dce1f0",
    image: "/products/power-brick.svg",
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    price: 119,
    category: "Accessories",
    tagline: "Keep the best bits in the frame.",
    description:
      "A tiny, durable action camera that clips onto your kit, so capturing a spontaneous moment is always easy.",
    rating: 4.5,
    color: "#f0ded7",
    image: "/products/clip-cam.svg",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
