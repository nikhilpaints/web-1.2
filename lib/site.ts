/* Central content + configuration for the Nikhil Paint site. */

export const SITE = {
  name: "Nikhil Paint",
  tagline: "Every Surface. A Beautiful Finish.",
  phoneDisplay: "+91 93527 97395",
  phoneHref: "tel:+919352797395",
  whatsappNumber: "919352797395",
  location: "Alwar, Rajasthan, India",
  instagramHandle: "@nikhilpaints_alwar",
  instagramUrl: "https://www.instagram.com/nikhilpaints_alwar/?hl=en",
  years: 2,
  projects: 100,
  services: 10,
};

const WHATSAPP_BASE = `https://wa.me/${SITE.whatsappNumber}?text=`;

export const waLink = (message?: string) =>
  WHATSAPP_BASE + encodeURIComponent(
    message ??
      "Hello Nikhil Paint! I am interested in your paint and polish services. I would like to discuss my requirements and get a quotation."
  );

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  id: string;
  index: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const SERVICES: Service[] = [
  {
    id: "interior-painting",
    index: "01",
    name: "Interior Painting",
    description: "Beautiful, refined and personalised interiors.",
    image: "/images/interior.jpg",
    imageAlt: "Freshly painted warm bedroom interior in soft ivory tones with natural sunlight",
  },
  {
    id: "exterior-painting",
    index: "02",
    name: "Exterior Painting",
    description: "Durable finishes that enhance and protect your property.",
    image: "/images/exterior.jpg",
    imageAlt: "Modern house exterior with a freshly painted warm facade in daylight",
  },
  {
    id: "wood-polishing",
    index: "03",
    name: "Wood & Furniture Polishing",
    description: "Restore and enhance the natural beauty of wood.",
    image: "/images/craft.jpg",
    imageAlt: "Craftsman hand polishing a wooden surface to a warm glossy finish",
  },
  {
    id: "pu-polish",
    index: "04",
    name: "PU Polish",
    description: "Smooth and premium polyurethane finishes.",
    image: "/images/pupolish.jpg",
    imageAlt: "High gloss PU polished wooden wardrobe door reflecting light",
  },
  {
    id: "duco-paint",
    index: "05",
    name: "Duco Paint",
    description: "Sleek and sophisticated decorative finishes.",
    image: "/images/duco.jpg",
    imageAlt: "Sleek Duco painted kitchen cabinets in a warm neutral tone",
  },
  {
    id: "melamine-polish",
    index: "06",
    name: "Melamine Polish",
    description: "Enhance wooden surfaces with protective finishes.",
    image: "/images/melamine.jpg",
    imageAlt: "Melamine polished wooden dining furniture in an elegant dining room",
  },
  {
    id: "wall-textures",
    index: "07",
    name: "Wall Textures & Decorative Finishes",
    description: "Add depth, character and personality to walls.",
    image: "/images/texture.jpg",
    imageAlt: "Decorative textured accent wall in a modern living room with warm lighting",
  },
  {
    id: "waterproofing",
    index: "08",
    name: "Waterproofing",
    description: "Protect surfaces against moisture and water damage.",
    image: "/images/waterproof.jpg",
    imageAlt: "Worker applying a waterproofing coating to a building terrace",
  },
  {
    id: "commercial-painting",
    index: "09",
    name: "Commercial Painting",
    description: "Professional painting solutions for business spaces.",
    image: "/images/commercial.jpg",
    imageAlt: "Professionally painted modern office interior workspace",
  },
  {
    id: "luxury-finishes",
    index: "10",
    name: "Luxury & Customised Finishes",
    description: "Tailored surface treatments for distinctive interiors.",
    image: "/images/luxury.jpg",
    imageAlt: "Luxury interior with walnut wood panelling and designer furniture",
  },
];

export const PRODUCT_CATEGORIES = [
  {
    name: "Interior Paints",
    note: "Emulsions for walls that stay beautiful — smooth mattes, velvety sheens and washable finishes.",
  },
  {
    name: "Exterior Paints",
    note: "Weather-shield paints that protect against sun, dust and monsoon while keeping colours true.",
  },
  {
    name: "Wood Polishes",
    note: "Traditional spirit-based and modern finishes that bring out the depth of natural grain.",
  },
  {
    name: "PU and Duco Finishes",
    note: "Factory-grade polyurethane and Duco systems for furniture, doors and panelling.",
  },
  {
    name: "Melamine Products",
    note: "Hard-wearing melamine coatings with a soft glow for kitchens, wardrobes and living pieces.",
  },
  {
    name: "Primers and Surface Preparation",
    note: "The unseen heroes — putties, primers and sealers that make every top coat flawless.",
  },
  {
    name: "Waterproofing Solutions",
    note: "Membranes and coatings for terraces, bathrooms, tanks and exterior walls.",
  },
  {
    name: "Decorative and Texture Products",
    note: "Textures, metallics and specialty effects for walls with personality.",
  },
];

export type Swatch = { name: string; hex: string };
export type SwatchFamily = { family: string; swatches: Swatch[] };

export const COLOUR_FAMILIES: SwatchFamily[] = [
  {
    family: "Warm Neutrals",
    swatches: [
      { name: "Ivory Cream", hex: "#F3EDE2" },
      { name: "Almond Milk", hex: "#E6D8C3" },
      { name: "Sand Dune", hex: "#D5C5B0" },
      { name: "Warm Taupe", hex: "#B9A58C" },
      { name: "Golden Camel", hex: "#A98F72" },
    ],
  },
  {
    family: "Earthy Tones",
    swatches: [
      { name: "Terracotta", hex: "#A76B50" },
      { name: "Clay Pot", hex: "#B97A5D" },
      { name: "Rustic Ochre", hex: "#C08A3E" },
      { name: "Burnt Sienna", hex: "#8F4F38" },
      { name: "Olive Grove", hex: "#7A7352" },
    ],
  },
  {
    family: "Modern Greys",
    swatches: [
      { name: "Driftwood", hex: "#B7B3AB" },
      { name: "Ash Whisper", hex: "#9C9A94" },
      { name: "Charcoal Mist", hex: "#6E6C66" },
      { name: "Graphite", hex: "#4A4844" },
    ],
  },
  {
    family: "Soft Pastels",
    swatches: [
      { name: "Blush Petal", hex: "#E9CFC4" },
      { name: "Sage Whisper", hex: "#C3CBB8" },
      { name: "Powder Sky", hex: "#C2D2DC" },
      { name: "Lilac Haze", hex: "#CFC2D4" },
    ],
  },
  {
    family: "Rich Wood Tones",
    swatches: [
      { name: "Walnut", hex: "#79513B" },
      { name: "Teak Gold", hex: "#9C6B3F" },
      { name: "Oak Honey", hex: "#B98A5A" },
      { name: "Mahogany", hex: "#6B3226" },
    ],
  },
];

export const FINISHES = ["Matte", "Satin", "Glossy", "Textured"] as const;

export const AUDIENCES = [
  {
    title: "Homeowners",
    text: "Homes refreshed room by room, with care and respect for your space.",
  },
  {
    title: "Interior Designers",
    text: "A finishing partner who executes your palette and detail faithfully.",
  },
  {
    title: "Architects",
    text: "Specifications translated into flawless, on-schedule surface work.",
  },
  {
    title: "Builders & Contractors",
    text: "Reliable crews and consistent quality across plots and projects.",
  },
  {
    title: "Hotels & Restaurants",
    text: "Durable, elegant finishes for hospitality spaces in daily use.",
  },
  {
    title: "Commercial Offices",
    text: "Clean, professional environments delivered with minimal disruption.",
  },
  {
    title: "Furniture Manufacturers",
    text: "PU, Duco and melamine finishing at scale for made-to-order pieces.",
  },
];

export const WHY_US = [
  {
    title: "Fair & Transparent Pricing",
    text: "Clear written estimates before work begins. No hidden costs, no surprises — only honest value.",
  },
  {
    title: "Premium Quality Finishes",
    text: "Careful surface preparation and quality products, so every coat looks and lasts its best.",
  },
  {
    title: "Friendly & Personalised Service",
    text: "We listen first. Colour advice, schedules and suggestions are shaped around you.",
  },
  {
    title: "Skilled Craftsmanship",
    text: "Trained hands for painting, polishing and decorative work — refined over two dedicated years.",
  },
  {
    title: "Attention to Detail",
    text: "Edges, corners, grain and sheen — the details most people notice last are the ones we finish first.",
  },
  {
    title: "100+ Completed Projects",
    text: "Homes, shops and offices across Alwar — a growing record of work we are proud to stand behind.",
  },
  {
    title: "Products & Services Under One Roof",
    text: "Materials and workmanship from a single, accountable team — simpler for you, better for the finish.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    text: "We visit your space, understand your requirements, preferences and budget, and take careful measurements.",
  },
  {
    step: "02",
    title: "Selection",
    text: "We help you choose the right colours, products and finishes — with swatches and honest guidance.",
  },
  {
    step: "03",
    title: "Execution",
    text: "Surface preparation, painting and polishing are carried out cleanly, on schedule, with daily care.",
  },
  {
    step: "04",
    title: "Final Finish",
    text: "We review every surface together with you, perfect the details and hand over a space you love.",
  },
];

export const SERVICE_OPTIONS = SERVICES.map((s) => s.name);
