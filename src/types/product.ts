export interface MediaItem {
  type: "image" | "video";
  url: string;
  poster?: string;
}

export interface ProductData {
  id: number;
  name: string;
  material: string;
  price: string;
  priceNumeric: number;
  images: string[]; // Keep for backward compatibility or initial migration
  media?: MediaItem[]; // New mixed-media support
  badge?: string;
  story: string;
  details: string[];
  limited?: boolean;
  description: string;
  longDescription: string;
  rating: number;
  reviewCount: number;
  category: "فاتوران" | "كهرمان" | "أحجار كريمة" | "يُسر" | "خشب";
}

