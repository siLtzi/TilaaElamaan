export type SanityImage = {
  _type: "image";
  asset: { _ref: string };
  alt: string;
  crop?: {
    left: number;
    top: number;
    right: number;
    bottom: number;
  };
  hotspot?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
};

export type Pillar = {
  title: string;
  text: string;
  image: SanityImage;
  shape: "soft" | "arch" | "circle";
};

export type ServicePackage = {
  name: string;
  description: string;
  includes: string[];
  priceLabel: string;
  price: string;
  featured: boolean;
  linkText: string;
};

export type HomePageContent = {
  _id: string;
  settings: {
    siteName: string;
    seoTitle: string;
    seoDescription: string;
  };
  navigation: {
    brandName: string;
    headerLogoUrl: string;
    footerLogoUrl: string;
    loaderLogoUrl: string;
    skipLink: string;
    headerLabel: string;
    mobileMenuLabel: string;
    footerLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    ideaLink: string;
    aboutLink: string;
    faqLink: string;
    servicesLink: string;
    storiesLink: string;
    priceDockLabel: string;
    contactLink: string;
  };
  hero: {
    announcement?: {
      enabled?: boolean;
      message?: string;
    };
    title: string;
    intro: string;
    primaryButton: string;
    secondaryButton: string;
    mainImage: SanityImage;
    smallImage: SanityImage;
  };
  manifesto: {
    quote: string;
    note: string;
  };
  pillars: {
    title: string;
    items: Pillar[];
  };
  moments: {
    title: string;
    intro: string;
    items: string[];
    closingText: string;
    image: SanityImage;
  };
  about: {
    title: string;
    paragraphs: string[];
    linkText: string;
    portrait: SanityImage;
  };
  services: {
    title: string;
    intro: string;
    packages: ServicePackage[];
    focusAreas: string[];
    focusLabel: string;
  };
  stories: {
    sectionLabel: string;
    quotes: { quote: string; attribution: string }[];
    mainImage: SanityImage;
    smallImage: SanityImage;
  };
  faq: {
    title: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    title: string;
    intro: string;
    nameLabel: string;
    emailLabel: string;
    challengeLabel: string;
    challengePlaceholder: string;
    challenges: string[];
    messageLabel: string;
    emailButton: string;
    copyButton: string;
    draftFieldLabel: string;
    emailSubject: string;
    copiedMessage: string;
    copyFallbackMessage: string;
    noEmailNote: string;
  };
  instagram: {
    enabled?: boolean;
    source?: "automatic" | "manual";
    profileUrl?: string;
    linkText?: string;
    title: string;
    note: string;
    images?: { _key?: string; image?: SanityImage }[];
  };
  footer: {
    statement: string;
    backToTop: string;
  };
};

type PageMetadata = {
  seoTitle: string;
  seoDescription: string;
};

export type ServicesPageContent = HomePageContent["services"] & PageMetadata & {
  heroImage: SanityImage;
  packagesTitle?: string;
  packagesIntro?: string;
  businessServices?: {
    enabled?: boolean;
    title?: string;
    description?: string;
    linkText?: string;
    price?: string;
  };
};

export type AboutPageContent = HomePageContent["about"] & PageMetadata & {
  intro: string;
};

export type ContactPageContent = HomePageContent["contact"] & PageMetadata & {
  image: SanityImage;
};

export type TestimonialsPageContent = HomePageContent["stories"] & PageMetadata & {
  title: string;
  intro: string;
  comparisonsTitle?: string;
  comparisons?: BeforeAfterItem[];
};

export type BeforeAfterItem = {
  _key: string;
  title?: string;
  description?: string;
  beforeImage?: SanityImage;
  afterImage?: SanityImage;
};
