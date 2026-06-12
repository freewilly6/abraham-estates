export type Property = {
  id: string;
  created_at?: string;
  title: string;
  description: string;
  status: "sale" | "rent";
  price: number;
  currency: "TTD" | "USD";
  location: string;
  borough: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number | null;
  images: string[];
  tags: string[];
  featured: boolean;
  published: boolean;
};

export type AgentProfile = {
  id: number;
  name: string;
  title: string;
  bio: string;
  photo_url: string | null;
  phone: string;
  whatsapp: string; // digits only, with country code, e.g. 18681234567
  email: string;
  instagram: string | null;
  facebook: string | null;
};

export type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  property_id: string | null;
  read: boolean;
};
