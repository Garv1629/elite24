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
  name: "Bhardwaj Properties",
  hindiName: "भारद्वाज प्रोपर्टीज",
  tagline: "Real Estate Consultant · Gaur City 2, Noida Extension",
  eyebrow: "REAL ESTATE CONSULTANT · GAUR CITY 2 · NOIDA EXTENSION",
  website: "https://maps.google.com/?q=Bhardwaj+Properties+14th+Avenue+Gaur+City+2+Ghaziabad+Uttar+Pradesh+201009",
  address: {
    line1: "14th Avenue, Gaur City 2",
    line2: "Noida Extension Region",
    mall: "14th Avenue",
    area: "Gaur City 2",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    pincode: "201009",
    fullAddress: "14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India",
    plusCode: "Gaur City 2, Noida Extension Region",
    googleMapsUrl: "https://maps.google.com/?q=Bhardwaj+Properties+14th+Avenue+Gaur+City+2+Ghaziabad+Uttar+Pradesh+201009"
  },
  phone: "+918506867107",
  displayPhone: "+91 85068 67107",
  whatsappNumber: "918506867107",
  email: "contact@bhardwajproperties.in",
  hours: "Open 24 hours",
  rating: {
    score: 4.8,
    count: 202,
    source: "Google Reviews"
  },
  serviceAreas: [
    "14th Avenue, Gaur City 2",
    "Gaur City 1 & Gaur City 2",
    "Noida Extension Region",
    "Greater Noida West & Techzone 4",
    "Ghaziabad – 201009 Corridor"
  ]
};

export const getWhatsAppUrl = (message?: string): string => {
  const defaultText = "Hello Bhardwaj Properties team, I am looking for residential flat rentals, 1 BHK flats, or office space assistance in Gaur City 2, Noida Extension and would like to connect.";
  const encodedText = encodeURIComponent(message || defaultText);
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodedText}`;
};
