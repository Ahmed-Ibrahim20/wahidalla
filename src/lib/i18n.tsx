'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

// ═══════════════════════════════════════════════
// TYPE DEFINITIONS
// ═══════════════════════════════════════════════

export type Lang = 'ar' | 'en';
export type Currency = 'EGP' | 'USD' | 'SAR';

export interface Translations {
  nav: {
    shop: string;
    story: string;
    videos: string;
    contact: string;
    cart: string;
    cta: string;
  };
  hero: {
    tagline: string;
    taglineSub: string;
    cta1: string;
    cta2: string;
    trust: string;
  };
  story: {
    heading: string;
    headingSub: string;
    copy1: string;
    copy2: string;
  };
  products: {
    title: string;
    titleSub: string;
    addToCart: string;
    joinWaitlist: string;
    giftPackaging: string;
    quickView: string;
    outOfStock: string;
    limitedEdition: string;
    almostGone: string;
    categories: {
      all: string;
      amber: string;
      wood: string;
      silver: string;
    };
    details: string;
    craftsmanship: string;
  };
  videos: {
    title: string;
    titleSub: string;
    watchNow: string;
    episodes: string;
    duration: string;
    views: string;
  };
  reviews: {
    title: string;
    titleSub: string;
  };
  trust: {
    securePayment: string;
    worldwideShipping: string;
    lifetimeWarranty: string;
  };
  footer: {
    newsletter: string;
    subscribe: string;
    emailPlaceholder: string;
    subscribed: string;
    quickLinks: string;
    contact: string;
    whatsapp: string;
    location: string;
    email: string;
    rights: string;
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  fab: {
    whatsapp: string;
    cart: string;
  };
  loading: string;
}

// ═══════════════════════════════════════════════
// TRANSLATIONS DATA
// ═══════════════════════════════════════════════

const ar: Translations = {
  nav: {
    shop: 'المتجر',
    story: 'قصتنا',
    videos: 'فيديوهات',
    contact: 'تواصل',
    cart: 'السلة',
    cta: 'اختار سبحتك',
  },
  hero: {
    tagline: 'شياكة في إيدك..',
    taglineSub: 'وراحة في قلبك.',
    cta1: 'اختار سبحتك',
    cta2: 'شوف أحدث رسايلنا',
    trust: '٢١ سنة صناعة يدوية | أكثر من ٢,٥٠٠ عميل سعيد',
  },
  story: {
    heading: 'سبحة تعيش معاك',
    headingSub: 'وتورثها',
    copy1: 'كل حبة متصنعة بحب وعناية.. عشان تكون رفيقك في كل تسبيحة.',
    copy2: 'من قلب إسطنبول، بندمج أحدث معايير الحرفية العثمانية مع أساليب عصرية عشان نقدمك سبح كل واحدة فيها قصة وروح.',
  },
  products: {
    title: 'كهرمان نادر',
    titleSub: 'وأخشاب طبيعية',
    addToCart: 'ضيف للشنطة',
    joinWaitlist: 'انضم لقائمة الانتظار',
    giftPackaging: 'أضف تغليف هدايا فاخر',
    quickView: 'نظرة سريعة',
    outOfStock: 'نفدت الكمية',
    limitedEdition: 'إصدار محدود',
    almostGone: 'آخر القطع!',
    categories: {
      all: 'الكل',
      amber: 'الكهرمان',
      wood: 'الأخشاب',
      silver: 'الفضة',
    },
    details: 'التفاصيل',
    craftsmanship: 'قصة الحرفية',
  },
  videos: {
    title: 'غذاء لروحك',
    titleSub: 'وعقلك',
    watchNow: 'شوف الآن',
    episodes: 'الحلقات السابقة',
    duration: 'مدة',
    views: 'مشاهدة',
  },
  reviews: {
    title: 'آراء عملائنا',
    titleSub: 'حقيقيين..经验和 كلام من القلب',
  },
  trust: {
    securePayment: 'دفع آمن ١٠٠٪',
    worldwideShipping: 'شحن لكل مكان',
    lifetimeWarranty: 'ضمان مدى الحياة',
  },
  footer: {
    newsletter: 'اشترك عشان توصلك رسايلنا الروحانية وتشكيلتنا الجديدة',
    subscribe: 'اشترك',
    emailPlaceholder: 'إيميلك هنا',
    subscribed: 'شكرًا لك! تم التسجيل بنجاح',
    quickLinks: 'لينكات سريعة',
    contact: 'تواصل معنا',
    whatsapp: 'واتساب',
    location: 'القاهرة، مصر',
    email: 'support@wahedbellah.com',
    rights: `© ${new Date().getFullYear()} وحد الله — جميع الحقوق محفوظة`,
    instagram: 'انستجرام',
    facebook: 'فيسبوك',
    tiktok: 'تيك توك',
  },
  fab: {
    whatsapp: 'خدمة VIP',
    cart: 'السلة',
  },
  loading: 'وحد الله',
};

const en: Translations = {
  nav: {
    shop: 'Shop',
    story: 'Our Story',
    videos: 'Video Hub',
    contact: 'Contact',
    cart: 'Cart',
    cta: 'Shop Now',
  },
  hero: {
    tagline: 'Elegance in Every Bead.',
    taglineSub: 'Crafted for the Soul.',
    cta1: 'Shop the Collection',
    cta2: 'Watch Our Latest Message',
    trust: '21 Years of Handcraft | 2,500+ Happy Clients',
  },
  story: {
    heading: 'A Heritage You',
    headingSub: 'Can Pass Down',
    copy1: 'Every bead is crafted with love and care.. to be your companion in every prayer.',
    copy2: 'From the heart of Istanbul, we blend the finest Ottoman craftsmanship with modern artistry to present prayer beads that carry a story and a soul.',
  },
  products: {
    title: 'Rare Amber',
    titleSub: '& Natural Woods',
    addToCart: 'Add to Cart',
    joinWaitlist: 'Join Waitlist',
    giftPackaging: 'Add Luxury Gift Packaging',
    quickView: 'Quick View',
    outOfStock: 'Out of Stock',
    limitedEdition: 'Limited Edition',
    almostGone: 'Last Pieces!',
    categories: {
      all: 'All',
      amber: 'Amber',
      wood: 'Woods',
      silver: 'Silver',
    },
    details: 'Details',
    craftsmanship: 'Craftsmanship Story',
  },
  videos: {
    title: 'Nourish',
    titleSub: 'Your Soul',
    watchNow: 'Watch Now',
    episodes: 'Previous Episodes',
    duration: 'Duration',
    views: 'views',
  },
  reviews: {
    title: 'Customer Reviews',
    titleSub: 'Real stories from real people',
  },
  trust: {
    securePayment: '100% Secure Payment',
    worldwideShipping: 'Ships Worldwide',
    lifetimeWarranty: 'Lifetime Warranty',
  },
  footer: {
    newsletter: 'Subscribe to receive our spiritual messages and new collections',
    subscribe: 'Subscribe',
    emailPlaceholder: 'Your email here',
    subscribed: 'Thank you! You\'re now subscribed.',
    quickLinks: 'Quick Links',
    contact: 'Contact Us',
    whatsapp: 'WhatsApp',
    location: 'Cairo, Egypt',
    email: 'support@wahedbellah.com',
    rights: `© ${new Date().getFullYear()} Wahed Bellah — All Rights Reserved`,
    instagram: 'Instagram',
    facebook: 'Facebook',
    tiktok: 'TikTok',
  },
  fab: {
    whatsapp: 'VIP Service',
    cart: 'Cart',
  },
  loading: 'Wahed Bellah',
};

const translations: Record<Lang, Translations> = { ar, en };

// ═══════════════════════════════════════════════
// CURRENCY CONVERSION
// ═══════════════════════════════════════════════

const currencyRates: Record<Currency, number> = {
  EGP: 1,
  USD: 0.0205,
  SAR: 0.0769,
};

const currencySymbols: Record<Currency, Record<Lang, string>> = {
  EGP: { ar: 'ج.م', en: 'EGP' },
  USD: { ar: '$', en: '$' },
  SAR: { ar: 'ر.س', en: 'SAR' },
};

export function convertPrice(egpPrice: number, currency: Currency): number {
  return Math.round(egpPrice * currencyRates[currency] * 100) / 100;
}

export function formatPrice(egpPrice: number, currency: Currency, lang: Lang): string {
  const converted = convertPrice(egpPrice, currency);
  const symbol = currencySymbols[currency][lang];
  if (lang === 'ar') {
    return `${converted.toLocaleString('ar-EG')} ${symbol}`;
  }
  if (currency === 'USD' || currency === 'SAR') {
    return `${symbol}${converted}`;
  }
  return `${converted} ${symbol}`;
}

// ═══════════════════════════════════════════════
// CONTEXT
// ═══════════════════════════════════════════════

interface I18nContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
  isRTL: boolean;
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ar');
  const [currency, setCurrency] = useState<Currency>('EGP');

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const value: I18nContextType = {
    lang,
    setLang,
    t: translations[lang],
    isRTL: lang === 'ar',
    currency,
    setCurrency,
  };

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
