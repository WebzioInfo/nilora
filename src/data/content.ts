export interface HeroSlide {
  id: string
  tab: string
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
  objectPosition: string
}

export const siteConfig = {
  brand: 'Nilora',
  tagline: 'Water with Minerals',
  originLine: 'From the Shore of Nila',
  company: 'Greenway Manufactures',
  address: 'Naripparamba, Ponnani, Malappuram – 673644, Kerala, India',
  website: 'nilora-marketing.vercel.app',
  primaryEmail: 'husain@nilorawater.com',
  operationsPartner: {
    label: 'Operations Team',
    name: 'Essar Enterprises',
    url: 'https://www.essarenterprises.co.in/',
    logo: '/assets/essar-logo-white.png',
  },
  nav: [
    { label: 'Products', href: '/#products' },
    { label: 'Our Story', href: '/#story' },
    { label: 'Purity', href: '/#purity' },
    { label: 'Distribution', href: '/#distribution' },
    { label: 'Contact', href: '/#contact' },
  ],
  hero: {
    primaryCta: { label: 'Explore Products', href: '#products' },
    secondaryCta: { label: 'Partner With Us', href: '#contact' },
    specs: [
      // '500 mL · 1 Ltr · 2 Ltr',
      // 'Automated Bottling Plant',
      // 'Enriched With Minerals',
      // 'Wholesale & Retail Supply',
    ],
  },
  heroSlides: [
    {
      id: 'origin',
      tab: 'Origin',
      eyebrow: 'Greenway Manufactures · Ponnani, Kerala',
      title: 'Pure Mineral Water from the Shore of Nila.',
      description:
        'Enriched with essential minerals and bottled through a fully automated purification, filling, and packing system inspired by the calm flow of Bharathappuzha.',
      image: '/assets/hero-river-4k.jpg',
      imageAlt: 'Nilora Water with Minerals bottle splashing in the Nila river at sunrise',
      objectPosition: 'object-[64%_center] lg:object-[62%_28%]',
    },
    {
      id: 'ice',
      tab: 'Chilled',
      eyebrow: 'Crisp Refreshment',
      title: 'Ice-Cold Purity, Sealed to Last.',
      description:
        'Balanced essential minerals deliver a clean, refreshing taste served chilled across banquets, restaurants, coastal resorts, and everyday homes.',
      image: '/assets/hero-ice-cooler.jpg',
      imageAlt: 'Chilled Nilora mineral water bottles glistening on crystal ice cubes',
      objectPosition: 'object-[62%_center]',
    },
    {
      id: 'business',
      tab: 'Business',
      eyebrow: 'Corporate & Hospitality',
      title: 'Built for Boardrooms & Enterprise Supply.',
      description:
        'Compact 500 mL bottles with clean, modern packaging tailored for executive meetings, conferences, hotels, and institutional hydration.',
      image: '/assets/hero-boardroom.jpg',
      imageAlt: 'Nilora 500 mL mineral water bottles placed on an executive boardroom table',
      objectPosition: 'object-[55%_center]',
    },
    {
      id: 'home-office',
      tab: '2 Ltr Jar',
      eyebrow: 'Home & Office Format',
      title: 'Crystal-Clear 2 Ltr. Table Hydration.',
      description:
        'Hygienically sealed 2-litre jars designed for effortless pouring across family dining tables, studios, clinics, and daily workspaces.',
      image: '/assets/hero-jar-2ltr.jpg',
      imageAlt: 'Nilora 2 Ltr mineral water dispenser jar surrounded by ice cubes',
      objectPosition: 'object-[58%_center]',
    },
    {
      id: 'travel',
      tab: 'On-the-Go',
      eyebrow: 'Travel & Lifestyle',
      title: 'Freshness Wherever the Road Leads.',
      description:
        'Easy-grip, condensation-ready bottles crafted for coastal drives, daily commutes, events, and active outdoor lifestyles across Kerala.',
      image: '/assets/hero-travel.jpg',
      imageAlt: 'Hand holding a chilled Nilora 500 mL bottle beside sunny palm trees',
      objectPosition: 'object-[62%_center]',
    },
    {
      id: 'retail',
      tab: 'Retail',
      eyebrow: 'Modern Trade & Wholesale',
      title: 'Trusted Shelf Presence Across Kerala.',
      description:
        'Backed by reliable fleet logistics and high-visibility deep-blue & emerald branding built for supermarkets, cafes, and regional distributors.',
      image: '/assets/hero-retail-shelf.jpg',
      imageAlt: 'Rows of Nilora 500 mL mineral water bottles stocked cleanly on a supermarket shelf',
      objectPosition: 'object-[60%_center]',
    },
  ] as HeroSlide[],
  products: [
    {
      name: '500 mL Personal Bottle',
      tag: 'On-the-Go',
      image: '/assets/hero-travel.jpg',
      summary:
        'Compact, easy-grip mineral water designed for travel, corporate meetings, events, and everyday retail grab-and-go.',
      spec: 'Retail & Event Packs',
    },
    {
      name: '1 Ltr Classic Bottle',
      tag: 'Everyday Essential',
      image: '/assets/hero-ice-cooler.jpg',
      summary:
        'Balanced hydration with added essential minerals—crafted for dining tables, hotels, restaurants, and daily home use.',
      spec: 'Crisp Mineral Balance',
    },
    {
      name: '2 Ltr Dispenser Jar',
      tag: 'Home & Office',
      image: '/assets/hero-jar-2ltr.jpg',
      summary:
        'Chilled, crystal-clear table and workplace hydration sealed cleanly for families, studios, clinics, and executive offices.',
      spec: 'Sealed Hygienic Cap',
    },
    {
      name: 'Corporate & Hospitality',
      tag: 'B2B Supply',
      image: '/assets/hero-boardroom.jpg',
      summary:
        'Dependable supply of crisp 500 mL bottles tailored for executive boardrooms, banquets, hotels, and institutional campuses.',
      spec: 'Dedicated Account Supply',
    },
    {
      name: 'Retail Shelf Presence',
      tag: 'Modern Trade',
      image: '/assets/hero-retail-shelf.jpg',
      summary:
        'High-contrast Nila blue and emerald packaging built to stand out on supermarket aisles, cafes, and highway outlets.',
      spec: 'POS Display Support',
    },
    {
      name: 'Wholesale Bulk Packs',
      tag: 'Distributor Ready',
      image: '/assets/shrink-pack.jpg',
      summary:
        'High-durability shrink-wrapped cases engineered for efficient warehousing, rapid supermarket restocking, and distributor margins.',
      spec: 'Carton & Pallet Ready',
    },
  ],
  story: {
    eyebrow: 'Our Origin',
    title: 'Nila, the Purity in Motion.',
    paragraphs: [
      'Nila—known as Bharathappuzha—is more than a river. It has carried culture, memory, and life across South Malabar for generations, flowing through lush landscapes and communities before meeting the Arabian Sea at Ponnani.',
      'Nilora is born from that very place: Nila and its oram—the shore. Our visual language and water philosophy echo the river’s calm flow, long bends, and enduring purity.',
    ],
    image: '/assets/water-floating.jpg',
    imageAlt: 'Nilora mineral water bottles floating in crystal clear rippling water',
  },
  purityMetrics: [
    { value: '100%', label: 'Automated purification, filling & sealing line' },
    { value: '3+', label: 'Core retail & bulk bottle formats available' },
    { value: '673644', label: 'Rooted in Naripparamba, Ponnani, Malappuram' },
  ],
  purityPillars: [
    {
      title: 'Automated Purification',
      description:
        'Zero-touch multi-stage filtration, filling, and capping system maintains consistent hygiene across every single batch.',
    },
    {
      title: 'Essential Minerals',
      description:
        'Carefully balanced mineral profile delivers a crisp, refreshing taste suited for daily hydration in tropical climates.',
    },
    {
      title: 'Tamper-Evident Sealing',
      description:
        'Every bottle and 2 Ltr jar leaves our plant securely sealed to protect freshness from production line to customer hand.',
    },
    {
      title: 'Responsible Supply Chain',
      description:
        'Efficient pack configurations and regional route planning out of Malappuram keep delivery reliable and waste minimal.',
    },
  ],
  distribution: {
    eyebrow: 'Distribution & Fleet',
    title: 'Built for reliable wholesale, retail, and institutional delivery.',
    description:
      'From neighborhood supermarkets and coastal resorts to corporate offices and large-scale events, Greenway Manufactures backs Nilora with dependable fleet logistics, branded visibility, and direct director-level partner support.',
    points: [
      'Supermarkets, hypermarkets & convenience chains',
      'Hotels, cafes, catering & banquet venues',
      'Corporate offices, hospitals & educational campuses',
      'Authorized regional distributors & fleet partners',
    ],
    truckImage: '/assets/fleet-truck.jpg',
    billboardImage: '/assets/billboard.jpg',
  },
  directors: [
    {
      name: 'Hussain Deenar',
      role: 'Founder',
      phone: '+91 99478 61886',
      phoneHref: 'tel:+919947861886',
      email: 'husain@nilorawater.com',
    },
    {
      name: 'Basheer',
      role: 'Director',
      phone: '+91 98765 43210',
      phoneHref: 'tel:+919876543210',
      email: 'basheer@nilorawater.com',
    },
    {
      name: 'Shareef',
      role: 'Director',
      phone: '+91 85531 85300',
      phoneHref: 'tel:+918553185300',
      email: 'Shareef@nilorawater.com',
    },
  ],
  faqs: [
    {
      question: 'What is Nilora Water with Minerals?',
      plainAnswer:
        'Nilora is a mineral-enriched packaged drinking water brand inspired by the Nila (Bharathappuzha) river in Kerala, India. Manufactured by Greenway Manufactures using a fully automated purification, filling, and packing system, Nilora delivers crisp, hygienic hydration for homes, hospitality, offices, and retail.',
    },
    {
      question: 'Who manages operations for Nilora?',
      plainAnswer:
        'Nilora’s operations team and business execution are supported by Essar Enterprises (https://www.essarenterprises.co.in/), working alongside Greenway Manufactures in Naripparamba, Ponnani, Malappuram, Kerala.',
      linkLabel: 'Essar Enterprises',
      linkUrl: 'https://www.essarenterprises.co.in/',
    },
    {
      question: 'What bottle sizes does Nilora offer?',
      plainAnswer:
        'Nilora is available in 500 mL personal bottles, 1 Ltr classic bottles, 2 Ltr hygienically sealed dispenser jars, and wholesale bulk shrink-wrapped cases for supermarkets, hotels, corporate offices, and events.',
    },
    {
      question: 'Where is Nilora bottled and distributed?',
      plainAnswer:
        'Nilora is manufactured by Greenway Manufactures at Naripparamba, Ponnani, Malappuram – 673644, Kerala, India, and supplies retail, wholesale, hospitality, and institutional partners across Ponnani, Malappuram, Thrissur, Kozhikode, Palakkad, and wider Kerala.',
    },
    {
      question: 'How can I order Nilora wholesale or become a distributor?',
      plainAnswer:
        'You can contact our leadership team directly by emailing husain@nilorawater.com, calling +91 99478 61886, or submitting a wholesale inquiry through the Contact section on nilora-marketing.vercel.app.',
    },
  ],
} as const
