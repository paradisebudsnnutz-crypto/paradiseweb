import type {
  CollectionItem,
  FeatureItem,
  NavItem,
  StatItem,
  TestimonialItem,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Why Paradise Buds", href: "#why" },
  { label: "Distributors", href: "#distributor" },
  { label: "Contact", href: "#contact" },
];

export const stats: StatItem[] = [
  { value: "10,000+", label: "Happy Customers" },
  { value: "250+", label: "Trusted Retail Partners" },
  { value: "99%", label: "Quality Consistency Rate" },
];

export const collections: CollectionItem[] = [
  {
    title: "Bridal Collection",
    description: "Statement jasmine styling crafted for unforgettable bridal moments.",
    image: "/images/jasmine_girl_2.png",
  },
  {
    title: "Daily Wear Collection",
    description: "Lightweight, effortless elegance designed for everyday tradition.",
    image: "/images/jasmine.png",
  },
  {
    title: "Festival Collection",
    description: "Celebration-ready blooms that stay graceful through long occasions.",
    image: "/images/jasmine_girl.png",
  },
  {
    title: "Temple & Bharatanatyam",
    description: "Refined floral forms trusted for devotion and stage presence.",
    image: "/images/jasmine_shop.png",
  },
];

export const features: FeatureItem[] = [
  {
    title: "Ultra Realistic",
    description: "Designed to closely match the charm of fresh jasmine.",
  },
  {
    title: "Long Lasting",
    description: "Retains shape, style, and visual freshness for extended use.",
  },
  {
    title: "Lightweight Comfort",
    description: "Balanced for secure wear from morning rituals to evening events.",
  },
  {
    title: "Premium Craftsmanship",
    description: "Every piece is finished with precision and care.",
  },
  {
    title: "Consistent Quality",
    description: "Reliable beauty and finish across every unit.",
  },
  {
    title: "Trusted by Professionals",
    description: "Preferred by stylists, retailers, and bridal experts.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Our bridal clients instantly notice the finish and realism. Paradise Buds elevates every hairstyle.",
    name: "Keerthana R.",
    role: "Bridal Stylist, Chennai",
  },
  {
    quote:
      "The consistency in quality and packaging helps us serve customers with confidence every day.",
    name: "Sundar M.",
    role: "Retail Partner, Coimbatore",
  },
];
