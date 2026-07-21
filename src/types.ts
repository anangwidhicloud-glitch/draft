export type IconName =
  | 'badge'
  | 'shield'
  | 'chart'
  | 'factory'
  | 'users'
  | 'file'
  | 'globe'
  | 'check'

export interface NavItem {
  label: string
  href: string
}

export interface ServiceItem {
  title: string
  description: string
  icon: IconName
  bullets: string[]
}

export interface StatItem {
  value: string
  label: string
}

export interface ProcessItem {
  number: string
  title: string
  description: string
}

export interface TestimonialItem {
  quote: string
  name: string
  role: string
  company: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ContentData {
  general: {
    companyName: string
    companyShortName: string
    tagline: string
    logoText: string
    browserTitle: string
    metaDescription: string
    primaryColor: string
    accentColor: string
    whatsappNumber: string
    whatsappMessage: string
    floatingWhatsappLabel: string
  }
  nav: {
    items: NavItem[]
    ctaLabel: string
  }
  hero: {
    eyebrow: string
    title: string
    highlightedTitle: string
    description: string
    primaryButton: string
    secondaryButton: string
    trustLabel: string
    trustItems: string[]
    imageUrl: string
    floatingCardTitle: string
    floatingCardText: string
    sealText: string
    scrollLabel: string
  }
  servicesIntro: {
    eyebrow: string
    title: string
    description: string
    cardLinkLabel: string
  }
  services: ServiceItem[]
  about: {
    eyebrow: string
    title: string
    description1: string
    description2: string
    imageUrl: string
    features: string[]
    cardValue: string
    cardLabel: string
    linkLabel: string
  }
  stats: StatItem[]
  processIntro: {
    eyebrow: string
    title: string
    description: string
  }
  process: ProcessItem[]
  differentiator: {
    eyebrow: string
    title: string
    description: string
    points: string[]
    buttonLabel: string
  }
  testimonialsIntro: {
    eyebrow: string
    title: string
    description: string
  }
  testimonials: TestimonialItem[]
  faqIntro: {
    eyebrow: string
    title: string
    description: string
    linkLabel: string
  }
  faqs: FaqItem[]
  cta: {
    eyebrow: string
    title: string
    description: string
    buttonLabel: string
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    addressLabel: string
    address: string
    phoneLabel: string
    phone: string
    emailLabel: string
    email: string
    hoursLabel: string
    hours: string
    formTitle: string
    namePlaceholder: string
    companyPlaceholder: string
    emailPlaceholder: string
    servicePlaceholder: string
    messagePlaceholder: string
    submitLabel: string
  }
  footer: {
    description: string
    linkTitle: string
    serviceTitle: string
    contactTitle: string
    serviceLinks: string[]
    copyright: string
    adminLabel: string
  }
}
