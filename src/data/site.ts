export const siteConfig = {
  name: "Edama",
  tagline: "Bespoke Joinery & Interior Fit-Out",
  location: "Muscat, Oman",
  description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman. CNC-cut MDF/MR-MDF precision meets artisanal finishing.",
  url: "https://edama.om",
  ogImage: "/og-default.jpg",
  contact: {
    address: "Al Khuwair, Muscat, Oman",
    phone: "+968 24 XX XXXX",
    email: "hello@edama.om",
  },
  social: {
    instagram: "https://instagram.com/edama",
    linkedin: "https://linkedin.com/company/edama",
    twitter: "https://twitter.com/edama",
  },
};

export const navigation = [
  { name: "Home", href: "/" },
  { name: "About & Craft", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export const services = [
  {
    id: "kitchens",
    title: "Custom Kitchens",
    shortDescription: "Precision-engineered cabinetry tailored to your culinary rituals.",
    description: "From concept to installation, we design and build kitchens that marry ergonomics with material honesty. CNC-cut MR-MDF carcasses, solid-surface worktops, integrated appliances, and hand-finished fronts — every detail considered.",
    features: [
      "MR-MDF carcass construction (moisture-resistant)",
      "Soft-close Blum / Hettich hardware",
      "Integrated appliance housing",
      "Solid surface / quartz / timber worktops",
      "Custom internal organisation systems",
      "Hand-sprayed or veneer front finishes",
    ],
    image: "/services/kitchen.jpg",
    imageAlt: "Custom kitchen with timber veneer fronts and stone worktop",
  },
  {
    id: "bedroom",
    title: "Bedroom Joinery",
    shortDescription: "Wardrobes, dressing rooms, and bedside joinery — built to last generations.",
    description: "Floor-to-ceiling wardrobes, walk-in dressing rooms, and integrated bedside units. We maximise every millimetre with sliding or hinged systems, internal LED lighting, velvet-lined drawers, and timber or lacquered fronts matched to your interior palette.",
    features: [
      "Floor-to-ceiling sliding / hinged wardrobes",
      "Walk-in dressing room configurations",
      "Integrated LED lighting systems",
      "Velvet-lined jewellery drawers",
      "Pull-down hanging rails",
      "Timber veneer or matte lacquer fronts",
    ],
    image: "/services/bedroom.jpg",
    imageAlt: "Walk-in dressing room with timber veneer fronts and integrated lighting",
  },
  {
    id: "tv-walls",
    title: "TV Feature Walls",
    shortDescription: "Sculptural media walls that conceal technology and reveal craft.",
    description: "Bespoke media walls integrate AV equipment, concealed cable management, acoustic paneling, and display shelving. CNC-milled grooves, timber batten detailing, or stone-clad surfaces — each wall is a considered composition, not an afterthought.",
    features: [
      "Concealed cable routing & AV racking",
      "Acoustic timber batten panels",
      "Integrated display shelving",
      "Motorised TV lift mechanisms",
      "Stone / timber / textured plaster finishes",
      "Ambient LED wash lighting",
    ],
    image: "/services/tv-wall.jpg",
    imageAlt: "TV feature wall with timber batten detailing and concealed AV",
  },
  {
    id: "full-interior",
    title: "Full Interior Execution",
    shortDescription: "Turnkey fit-out from concept drawings to final handover.",
    description: "We manage the complete interior journey — spatial planning, detailed shop drawings, CNC production, site installation, and final styling. Single-point responsibility for joinery, fixed furniture, wall panelling, doors, and architectural details across residential and hospitality projects.",
    features: [
      "Spatial planning & 3D visualisation",
      "Detailed shop drawings & specifications",
      "CNC production in our Muscat workshop",
      "Site installation by our craftsmen",
      "Project management & scheduling",
      "Defects liability period included",
    ],
    image: "/services/full-interior.jpg",
    imageAlt: "Full interior fit-out showing wall panelling and custom joinery",
  },
];

export const projects = [
  {
    id: "al-mouj-villa",
    title: "Al Mouj Villa",
    category: "Residential",
    location: "Al Mouj, Muscat",
    description: "Complete interior fit-out for a 650m² waterfront villa. Custom kitchen with Calacatta quartz, master dressing room with illuminated glass-front cabinets, TV feature wall in smoked oak battens, and whole-home wall panelling.",
    images: [
      "/projects/al-mouj/1.jpg",
      "/projects/al-mouj/2.jpg",
      "/projects/al-mouj/3.jpg",
    ],
    thumbnail: "/projects/al-mouj/thumb.jpg",
    thumbnailAlt: "Al Mouj Villa kitchen with stone island and timber veneer cabinets",
    year: 2024,
    featured: true,
  },
  {
    id: "ghubrah-residence",
    title: "Ghubrah Residence",
    category: "Residential",
    location: "Al Ghubrah, Muscat",
    description: "Bespoke kitchen and scullery with fluted glass fronts, integrated Miele appliances, and book-matched marble splashback. Bedroom wing with four fitted wardrobes in matte sage lacquer.",
    images: [
      "/projects/ghubrah/1.jpg",
      "/projects/ghubrah/2.jpg",
    ],
    thumbnail: "/projects/ghubrah/thumb.jpg",
    thumbnailAlt: "Ghubrah kitchen with fluted glass cabinet fronts",
    year: 2024,
  },
  {
    id: "qurm-penthouse",
    title: "Qurm Penthouse",
    category: "Residential",
    location: "Qurm, Muscat",
    description: "Panoramic penthouse fit-out: linear kitchen with concealed pocket doors, master suite dressing room with centre island, and a dual-sided TV feature wall separating living from study.",
    images: [
      "/projects/qurm/1.jpg",
      "/projects/qurm/2.jpg",
      "/projects/qurm/3.jpg",
      "/projects/qurm/4.jpg",
    ],
    thumbnail: "/projects/qurm/thumb.jpg",
    thumbnailAlt: "Qurm Penthouse linear kitchen with pocket doors",
    year: 2023,
  },
  {
    id: "al-khuwair-office",
    title: "Al Khuwair Executive Offices",
    category: "Commercial",
    location: "Al Khuwair, Muscat",
    description: "Executive office suite with wall-to-wall timber panelling, integrated joinery desk systems, concealed AV, and a tea-point kitchenette in reconstituted veneer.",
    images: [
      "/projects/khuwair/1.jpg",
      "/projects/khuwair/2.jpg",
    ],
    thumbnail: "/projects/khuwair/thumb.jpg",
    thumbnailAlt: "Al Khuwair office with timber wall panelling and integrated desk",
    year: 2023,
  },
  {
    id: "hajar-mountain-lodge",
    title: "Hajar Mountain Lodge",
    category: "Hospitality",
    location: "Jebel Akhdar",
    description: "Boutique lodge fit-out: 12 guest room wardrobes, reception desk in live-edge timber, dining banquette joinery, and feature walls in local stone with CNC-milled geometric patterns.",
    images: [
      "/projects/hajar/1.jpg",
      "/projects/hajar/2.jpg",
      "/projects/hajar/3.jpg",
    ],
    thumbnail: "/projects/hajar/thumb.jpg",
    thumbnailAlt: "Hajar Mountain Lodge reception with live-edge timber desk",
    year: 2022,
  },
  {
    id: "muttrah-heritage",
    title: "Muttrah Heritage Restoration",
    category: "Heritage",
    location: "Muttrah, Muscat",
    description: "Sensitive joinery restoration in a 1920s merchant house. Custom doors with traditional mortise-and-tenon, built-in seating with hand-carved details, and replica wall panelling matching original profiles.",
    images: [
      "/projects/muttrah/1.jpg",
      "/projects/muttrah/2.jpg",
    ],
    thumbnail: "/projects/muttrah/thumb.jpg",
    thumbnailAlt: "Muttrah heritage house with restored traditional joinery",
    year: 2022,
  },
];

export const craftStats = [
  { value: "15+", label: "Years of Craftsmanship" },
  { value: "300+", label: "Projects Delivered" },
  { value: "12", label: "In-House Craftsmen" },
  { value: "2,000m²", label: "Workshop Capacity" },
];

export const processSteps = [
  {
    number: "01",
    title: "Consultation & Brief",
    description: "We visit your site, understand your vision, and define the scope — from a single wardrobe to a full interior.",
  },
  {
    number: "02",
    title: "Design & Visualisation",
    description: "Spatial plans, 3D renders, and material boards bring the concept to life. You approve every detail before production.",
  },
  {
    number: "03",
    title: "Shop Drawings & Specs",
    description: "Technical drawings for every component — CNC cutting lists, hardware schedules, finish specifications, and installation guides.",
  },
  {
    number: "04",
    title: "CNC Production",
    description: "Precision cutting in our Muscat workshop. MR-MDF, hardwoods, veneers, and composites processed on 3-axis and 5-axis machines.",
  },
  {
    number: "05",
    title: "Hand Finishing",
    description: "Spray booths, veneer pressing, edge banding, and hand-rubbed oils. Every surface receives the attention it deserves.",
  },
  {
    number: "06",
    title: "Installation & Handover",
    description: "Our craftsmen install on-site with precision. Final walkthrough, care guide, and defects liability period included.",
  },
];

export const materials = [
  {
    name: "MR-MDF",
    description: "Moisture-resistant medium-density fibreboard — our core carcass material. Stable, uniform, and ideal for CNC precision.",
    applications: ["Carcasses", "Internal structures", "Painted fronts"],
  },
  {
    name: "Hardwood Veneers",
    description: "Real timber veneers — oak, walnut, ash, teak — pressed onto stable substrates. The warmth of solid wood with dimensional stability.",
    applications: ["Fronts", "Wall panelling", "Feature details"],
  },
  {
    name: "Solid Surface",
    description: "Acrylic-polyester composites (Corian, Hi-Macs) — seamless, repairable, and hygienic. Integrated sinks and coved upstands.",
    applications: ["Kitchen worktops", "Vanity tops", "Integrated basins"],
  },
  {
    name: "Natural Stone",
    description: "Marble, quartzite, granite — selected slab by slab. Book-matched veins, honed or polished finishes, sealed for longevity.",
    applications: ["Kitchen islands", "Splashbacks", "Feature walls"],
  },
  {
    name: "Textured Plasters",
    description: "Lime-based and clay plasters — breathable, tactile, and timeless. Applied by specialist artisans for feature walls.",
    applications: ["TV walls", "Bedroom features", "Reception areas"],
  },
];
