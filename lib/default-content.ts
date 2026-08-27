// Default site copy — mirrors the hardcoded marketing text that shipped before the
// admin panel existed. Components render these defaults synchronously (unchanged
// first paint / SEO baseline) and swap in fetched overrides after mount.

export type ImageRef = { key: string; defaultSrc: string };

export type BusinessInfo = {
  name: string;
  whatsappNumber: string; // digits only, e.g. "919156457004" — used in wa.me links
  email: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  gst: string;
  founderName: string;
  founderTitle: string;
  logo: ImageRef;
};

export type HeroSlide = ImageRef & { alt: string };

export type HeroContent = {
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  trustBadges: string[];
  ctaPrimary: string;
  ctaWhatsapp: string;
  slides: HeroSlide[];
};

export type AboutHighlight = { icon: string; title: string; desc: string };

export type AboutContent = {
  eyebrow: string;
  headingPlain: string;
  headingHighlight: string;
  paragraph1: string;
  paragraph2: string;
  highlights: AboutHighlight[];
};

export type ServiceItem = {
  icon: string;
  accent: string;
  glow: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
};

export type ServicesContent = {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  quoteText: string;
  quoteAuthor: string;
  items: ServiceItem[];
};

export type ProductCategory = {
  icon: string;
  image: ImageRef | null;
  title: string;
  tag: string;
  items: string[];
  featured?: boolean;
};

export type ProductsContent = {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  categories: ProductCategory[];
};

export type PreciousGem = { icon: string; name: string; desc: string };
export type RashiRatna = { name: string; en: string };

export type PreciousContent = {
  eyebrow: string;
  headingPlain: string;
  headingHighlight: string;
  intro: string;
  whatIsHeading: string;
  whatIsParagraph1: string;
  whatIsParagraph2: string;
  gems: PreciousGem[];
  rashiRatna: RashiRatna[];
  listHeading: string;
  listSubtitle: string;
};

export type ContactContent = {
  eyebrow: string;
  headingPlain: string;
  headingHighlight: string;
  subtitle: string;
};

export type FooterContent = {
  tagline: string;
  quickLinks: { href: string; label: string }[];
  services: string[];
  developedBy: string;
};

export type ClientEntry = { name: string; location: string };

export type ClientsContent = {
  eyebrow: string;
  headingPlain: string;
  headingHighlight: string;
  subtitle: string;
  list: ClientEntry[];
  stats: { value: string; label: string }[];
};

export type NavLink = { href: string; label: string };

export type SiteContent = {
  business: BusinessInfo;
  navLinks: NavLink[];
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  products: ProductsContent;
  precious: PreciousContent;
  contact: ContactContent;
  footer: FooterContent;
  clients: ClientsContent;
};

export const DEFAULT_CONTENT: SiteContent = {
  business: {
    name: "Gargi Minerals Industry Consultant",
    whatsappNumber: "919156457004",
    email: "gargi.mic@gmail.com",
    addressLine1: "142, Darshan Colony,",
    addressLine2: "Nandanvan Layout, Nagpur – 440024",
    addressLine3: "Maharashtra, India",
    gst: "27ARCPR5399E1ZD",
    founderName: "Dr. R.A. Rathod",
    founderTitle: "Founder & CEO",
    logo: { key: "logo", defaultSrc: "/assets/gmic-logo.jpg" },
  },
  navLinks: [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/#services", label: "Services" },
    { href: "/#precious", label: "Rashi Ratna" },
    { href: "/stones", label: "Minerals & Gemstones 💎" },
    { href: "/#clients", label: "Clients" },
    { href: "/#contact", label: "Contact" },
  ],
  hero: {
    badge: "Premium Minerals & Geological Services",
    titleLine1: "GARGI",
    titleLine2: "Minerals Industry Consultant",
    subtitle:
      "Your trusted partner for premium natural minerals, gemstones, diamonds & expert geological services across India.",
    trustBadges: ["🏆 ISO 9001:2015", "🌏 Pan-India Service", "🔬 20+ Yrs Expertise", "💎 1000+ Clients"],
    ctaPrimary: "Explore Products →",
    ctaWhatsapp: "WhatsApp Us",
    slides: [
      {
        key: "hero-slide-1",
        defaultSrc: "https://images.unsplash.com/photo-1523848309072-c199db53f137?auto=format&fit=crop&w=1920&q=80",
        alt: "Open cast mining operations",
      },
      {
        key: "hero-slide-2",
        defaultSrc: "https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1920&q=80",
        alt: "Mining site with equipment",
      },
      {
        key: "hero-slide-3",
        defaultSrc: "https://images.unsplash.com/photo-1560427450-00fa9481f01e?auto=format&fit=crop&w=1920&q=80",
        alt: "Natural mineral specimens",
      },
    ],
  },
  about: {
    eyebrow: "About Us",
    headingPlain: "Leaders in",
    headingHighlight: "Mineral Expertise",
    paragraph1:
      "Gargi Minerals Industry Consultant offers a wide variety of rocks and mineral specimens for institutes and organisations, providing Hydrogeological, Geological, Geophysical and Mineral Exploration services.",
    paragraph2:
      "We stock the prime range of Natural Mineral Specimens and provide Petrological and Gemological services — a remarkable enterprise delivering superior quality products and services.",
    highlights: [
      { icon: "🌍", title: "Geological Expertise", desc: "Deep scientific knowledge of earth structures, rocks, soils and mineral formations." },
      { icon: "💎", title: "Premium Specimens", desc: "Prime range of natural mineral specimens for institutes and organisations." },
      { icon: "🔬", title: "Petrological Services", desc: "Expert petrological and gemological identification and valuation services." },
      { icon: "🏆", title: "ISO 9001:2015", desc: "Certified company ensuring the highest quality standards in every service." },
    ],
  },
  services: {
    eyebrow: "What We Do",
    headingPrefix: "Our",
    headingHighlight: "Expert Services",
    subtitle: "Comprehensive geological, geophysical, and environmental services backed by decades of field expertise.",
    quoteText:
      "Beneath the soil, where secrets lie dormant, I trace the hidden paths of water. Through vast rock formations and dark fissures, an unseen world flows, revealed to my gaze. I measure the seepage and inspect the wells, reading the history held within the heart of the stone. No magic wand, no miraculous feat—I simply harness the power of science to secure the water we need. From the raindrops falling from the sky to the aquifers hidden deep below, I safeguard every single drop—for the sake of human life…",
    quoteAuthor: "Dr. R.A. Rathod",
    items: [
      {
        icon: "🗺️",
        accent: "border-l-emerald-500",
        glow: "group-hover:shadow-emerald-500/20",
        title: "Geological & Geophysical Survey",
        subtitle: "Survey & Consultant Services",
        desc: "Scientific study of earth structure including origin and history of rocks. Mineral Exploration Planning, Reconciliation Studies, and state-of-the-art visualization technologies.",
        features: ["Mineral Exploration Planning", "Reconciliation Studies", "Prospecting Methodologies", "Geophysical Analysis"],
      },
      {
        icon: "💧",
        accent: "border-l-blue-500",
        glow: "group-hover:shadow-blue-500/20",
        title: "Groundwater Management",
        subtitle: "Hydrogeological Survey Services",
        desc: "Experts in hydrogeological survey for groundwater extractions — Borewell, Dugwell and Tube well. Groundwater management, Rainwater Harvesting, and NOC from CGWA.",
        features: ["Borewell & Dugwell Surveys", "Tube Well Planning", "CGWA NOC Assistance", "Water Quality Testing"],
      },
      {
        icon: "🌧️",
        accent: "border-l-green-500",
        glow: "group-hover:shadow-green-500/20",
        title: "Rainwater Harvesting",
        subtitle: "Rainwater Management",
        desc: "Collection and storage of rainwater from rooftops, roads and open grounds to prevent decline in groundwater levels and conserve surface water.",
        features: ["Collection Systems", "Groundwater Recharge", "V-wire / Borewell Filters", "System Maintenance"],
      },
      {
        icon: "🔍",
        accent: "border-l-violet-500",
        glow: "group-hover:shadow-violet-500/20",
        title: "Minerals & Rock Identification",
        subtitle: "Scientific Mineralogy Services",
        desc: "Expert scientific identification of minerals and rocks with detailed reports. Gemological valuation for precious and semi-precious stones.",
        features: ["Petrological Analysis", "Gemological Valuation", "Identification Reports", "Lab Testing"],
      },
    ],
  },
  products: {
    eyebrow: "Product Range",
    headingPrefix: "Our",
    headingHighlight: "Premium Collection",
    subtitle:
      "35+ mineral specimens, 17+ semi-precious stones, precious gemstones, bracelets and geological equipment — all in one place.",
    categories: [
      {
        icon: "🌋",
        image: { key: "product-igneous-sedimentary", defaultSrc: "/assets/stones-images/basalt.png" },
        title: "Igneous & Sedimentary Rocks",
        tag: "Rock Specimens",
        items: ["Basalt", "Granite", "Pumice Stone", "Sandstone", "Shale", "Limestone", "Marble", "Obsidian"],
      },
      {
        icon: "✨",
        image: { key: "product-mineral-specimens", defaultSrc: "/assets/stones-images/malachite-rough.png" },
        title: "Mineral Specimens",
        tag: "35+ Varieties",
        items: ["Lepidolite", "Shungite", "Cavansite", "Peridot", "Selenite", "Milky Quartz", "Malachite", "Mica", "Calcite", "Fluorite", "Agate", "Tourmaline"],
      },
      {
        icon: "💎",
        image: { key: "product-precious-gemstones", defaultSrc: "/assets/stones-images/ruby.png" },
        title: "Precious Gemstones",
        tag: "Premium Quality",
        items: ["Diamond", "Ruby", "Natural Emerald", "Blue Sapphire (5.84 ct)", "Ceylon Sapphire", "Moissanite", "Red Coral", "Pearl"],
        featured: true,
      },
      {
        icon: "🔮",
        image: { key: "product-semi-precious-gemstones", defaultSrc: "/assets/stones-images/tiger-eye-stone.png" },
        title: "Semi-Precious Gemstones",
        tag: "17+ Varieties",
        items: ["Cinnabar", "Nummite", "Black Rutile Quartz", "Golden Rutilated Quartz", "Green Aventurine", "Opal Stone", "Jasper", "Tiger Eye", "Citrine", "Raw Agate", "Cat's Eye"],
      },
      {
        icon: "🪬",
        image: { key: "product-rudraksha-pearls", defaultSrc: "/assets/stones-images/five-mukhi-rudraksha.png" },
        title: "Rudraksha & Pearls",
        tag: "Sacred Stones",
        items: ["One Mukhi Rudraksha", "Three Mukhi Rudraksha", "Natural Pearl", "Certified Rudraksha"],
      },
      {
        icon: "💠",
        image: { key: "product-decorative-stones", defaultSrc: "/assets/stones-images/geode.png" },
        title: "Decorative Stones",
        tag: "Home & Décor",
        items: ["Red Jasper", "Heart-shaped Stones", "Citrine Clusters", "Tiger Eye Palm Stone", "Tumbled Stones", "Crystal Clusters"],
      },
      {
        icon: "📿",
        image: { key: "product-bracelets-jewellery", defaultSrc: "/assets/stones-images/crystal-healing-bracelet.png" },
        title: "Bracelets & Jewellery",
        tag: "Handcrafted",
        items: ["Gemstone Beads Bracelet", "Crystal Healing Bracelet", "Malachite Bracelet", "Tiger Eye Band", "Custom Mineral Jewellery"],
      },
      {
        icon: "🔧",
        image: null,
        title: "Rainwater Harvesting Filters",
        tag: "Equipment",
        items: ["Model M1 Filter", "Model M2 Filter", "Model M3 Filter", "Model M4 Filter", "V-wire Filter", "Borewell Screen Filters"],
      },
    ],
  },
  precious: {
    eyebrow: "Precious · Rashi Ratna",
    headingPlain: "Crafting Brilliance with",
    headingHighlight: "Natural Luxurious Stones",
    intro:
      "Lavik Gem & Jewels — a journey of pure brilliance and enchanting artistry. Crafted with precision and sourced ethically, our precious stones offer eternal grandeur and shine. From Ruby and Sapphire to Emerald and Diamond, be inspired to shine forever with elegance and style.",
    whatIsHeading: "What Are Precious Gemstones?",
    whatIsParagraph1:
      "Only four stones are considered “precious”: sapphires, diamonds, rubies and emeralds. These four have historically been the priciest and most valuable kinds of gemstones. All others are regarded as semi-precious — such as tanzanite, opal, aquamarine, morganite, amethyst, topaz, moonstone, garnet, peridot, onyx, tourmaline, rose quartz and citrine.",
    whatIsParagraph2: "Precious stones are rare gemstones found in nature, treasured for their beauty, durability and rarity.",
    gems: [
      { icon: "❤️", name: "Ruby", desc: "Most coveted when it is a deep shade of red with a touch of blue. Rubies are commonly used as a symbol of intense love and romance since they are known to arouse passion and devotion. The gem's captivating look radiates strong yet comforting energy that draws people to both the stone and the person wearing it." },
      { icon: "💚", name: "Emerald", desc: "Well renowned for its calming qualities and represents rebirth and hope. This precious gem has long been linked to stories of unwavering love, loyalty and honesty. It lives up to its promise of boosting the wearer's appearance — from informal meetings to formal dinners and everything in between." },
      { icon: "💙", name: "Sapphire", desc: "One of the most expensive gemstones in the world. Sapphire comes in a range of hues, including blue, pink and yellow. The blue variant is the most popular and expensive, astounding you with its deep ocean-blue tones, while pink sapphires — light pink, orange-hued, purplish and every shade in between — are growing ever more popular." },
      { icon: "💎", name: "Diamond", desc: "Traditionally seen as a symbol of faithfulness, love, purity and innocence, diamonds have been regarded over the centuries as a love-bearing crystal — dependable in its virtues when received as a gift. Its illumination inspires imagination and ingenuity, while its hardness and invincibility bring strength, fortitude and courage." },
    ],
    rashiRatna: [
      { name: "Panna", en: "Emerald Stone" },
      { name: "Manik", en: "Ruby Stone" },
      { name: "Pukhraj", en: "Yellow Sapphire" },
      { name: "Neelam", en: "Blue Sapphire" },
      { name: "Hara Pukhraj", en: "Green Sapphire" },
      { name: "Gulabi Pukhraj", en: "Pink Sapphire" },
      { name: "Safed Pukhraj", en: "White Sapphire" },
      { name: "Gomed", en: "Hessonite" },
      { name: "Lehsunia", en: "Cat's Eye" },
      { name: "Moti", en: "Pearl" },
      { name: "Moonga", en: "Coral Stone" },
      { name: "Heera", en: "Diamond" },
    ],
    listHeading: "List of Precious Stones",
    listSubtitle: "Authentic Rashi Ratna, sourced & certified.",
  },
  contact: {
    eyebrow: "Reach Us",
    headingPlain: "Get In",
    headingHighlight: "Touch",
    subtitle: "Reach us via email or WhatsApp — we respond promptly.",
  },
  footer: {
    tagline: "ISO 9001:2015 certified company offering premium minerals, gemstones, and expert geological services across India.",
    quickLinks: [
      { href: "#home", label: "Home" },
      { href: "#products", label: "Products" },
      { href: "#services", label: "Services" },
      { href: "#clients", label: "Clients" },
      { href: "#contact", label: "Contact" },
    ],
    services: ["Geological Survey", "Groundwater Management", "Rainwater Harvesting", "Mineral Identification", "Gemological Valuation"],
    developedBy: "Shailesh Gokhale",
  },
  clients: {
    eyebrow: "Trusted By",
    headingPlain: "Our",
    headingHighlight: "Valued Clients",
    subtitle: "Trusted by leading companies across mining, pharma, automotive and infrastructure sectors in India.",
    list: [
      { name: "Lloyds Metals and Energy Limited", location: "Chandrapur, Maharashtra" },
      { name: "KEC International Limited", location: "Nagpur, Maharashtra" },
      { name: "Aurobindo Pharma Limited", location: "Hyderabad, Telangana" },
      { name: "Thinklabs Techno Solutions Pvt. Ltd.", location: "Andheri (East), Mumbai" },
      { name: "Fitkids Education and Training Pvt. Ltd.", location: "Bangalore, Karnataka" },
      { name: "Jagdamba Stone Crusher", location: "Wardha, Maharashtra" },
      { name: "Vaishnavi Laminates and Wood Works Pvt. Ltd.", location: "Nagpur, Maharashtra" },
      { name: "Avani Associates", location: "Nagpur, Maharashtra" },
      { name: "Western Coalfields Ltd.", location: "Nagpur, Maharashtra" },
      { name: "CIE Automotive India Ltd.", location: "Nagpur" },
      { name: "MSP Steel & Power Limited", location: "Raigarh, Chhattisgarh" },
    ],
    stats: [
      { value: "11+", label: "Enterprise Clients" },
      { value: "4", label: "States Covered" },
      { value: "100%", label: "Satisfaction Rate" },
      { value: "Pan India", label: "Service Reach" },
    ],
  },
};
