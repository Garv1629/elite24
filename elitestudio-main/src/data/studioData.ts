export interface StudioInfo {
  name: string;
  hindiName?: string;
  tagline: string;
  eyebrow: string;
  reraNumber?: string;
  website?: string;
  address: {
    line1: string;
    line2: string;
    mall: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
    fullAddress: string;
    plusCode: string;
    googleMapsUrl: string;
  };
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
  email: string;
  hours: string;
  rating: {
    score: number;
    count: number;
    source: string;
  };
  serviceAreas: string[];
}

export const STUDIO_INFO: StudioInfo = {
  name: "Al-Barkat Estate Agents",
  hindiName: "अल-बरकत एस्टेट एजेंट्स",
  tagline: "Trusted Real Estate Agent · Andheri West, Mumbai",
  eyebrow: "REAL ESTATE AGENT · ANDHERI WEST · MUMBAI",
  website: "https://maps.google.com/?q=Al-Barkat+Estate+Agents+Andheri+West+Mumbai",
  address: {
    line1: "Apna Bazar Rd, Dhake Colony",
    line2: "Sahakar Nagar, Azad Nagar",
    mall: "Apna Bazar Rd",
    area: "Andheri West",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400053",
    fullAddress: "Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai, Maharashtra 400053",
    plusCode: "4RHJ+6W Mumbai, Maharashtra",
    googleMapsUrl: "https://maps.google.com/?q=Al-Barkat+Estate+Agents+Apna+Bazar+Rd+Dhake+Colony+Sahakar+Nagar+Azad+Nagar+Andheri+West+Mumbai+400053"
  },
  phone: "+918369132945",
  displayPhone: "083691 32945",
  whatsappNumber: "918369132945",
  email: "contact@albarkatestate.com",
  hours: "Monday – Sunday: 10:00 AM – 7:30 PM",
  rating: {
    score: 4.7,
    count: 102,
    source: "Google Maps Reviews"
  },
  serviceAreas: [
    "Andheri West & Lokhandwala",
    "Azad Nagar & Sahakar Nagar",
    "Dhake Colony & Apna Bazar",
    "DN Nagar & Versova Corridor",
    "Juhu & Western Suburbs Mumbai"
  ]
};

export const getWhatsAppUrl = (message?: string): string => {
  const defaultText = "Hello Al-Barkat Estate Agents team, I am looking for flats and residential properties in Andheri West, Mumbai and would like to connect.";
  const encodedText = encodeURIComponent(message || defaultText);
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodedText}`;
};
