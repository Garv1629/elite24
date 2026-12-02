export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
  imageUrl: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "residential-flat-rentals",
    number: "01",
    title: "Residential Flat Rentals",
    tagline: "Verified family and bachelor apartments across Gaur City 2 & Noida Extension.",
    summary: "Bhardwaj Properties (भारद्वाज प्रोपर्टीज) helps tenants and families find well-maintained residential flat rentals in 14th Avenue, Gaur City 2, and across the Noida Extension region with transparent terms.",
    deliverables: [
      "Shortlisted residential flats across Gaur City 2 avenues",
      "Furnished, semi-furnished, and unfurnished flat rental options",
      "Transparent rent, security deposit, and maintenance details",
      "Smooth property visits and owner coordination"
    ],
    specs: [
      { label: "Category", value: "Real Estate Consultant" },
      { label: "Coverage", value: "Gaur City 2, Noida Extension Region" },
      { label: "Operating Hours", value: "Open 24 hours" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "one-bhk-flat-rentals",
    number: "02",
    title: "1 BHK Flat Rentals",
    tagline: "Compact, well-connected 1 BHK homes tailored for comfort and convenience.",
    summary: "Dedicated options for 1 BHK flat rentals in 14th Avenue, Gaur City 2, Ghaziabad – 201009, ideal for working professionals, couples, and individuals seeking gated society living.",
    deliverables: [
      "Curated 1 BHK flat rentals in 14th Avenue & Gaur City 2",
      "Ready-to-move options with 24/7 security & power backup",
      "Convenient access to local markets and Noida Extension transit",
      "Fast viewing schedules available round the clock"
    ],
    specs: [
      { label: "Consultancy", value: "Bhardwaj Properties" },
      { label: "Rating", value: "4.8/5 (202 Google Reviews)" },
      { label: "Address", value: "14th Avenue, Gaur City 2, Ghaziabad 201009" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "property-search-assistance",
    number: "03",
    title: "Property Search Assistance",
    tagline: "Guided property discovery from first inquiry to final selection.",
    summary: "Navigating Gaur City 2 and the Noida Extension region is effortless with our dedicated property search assistance. We shortlist matching options, coordinate visits, and keep your search focused.",
    deliverables: [
      "Requirement mapping for locality, floor, and configuration",
      "Scheduled property tours across Gaur City 2 & Noida Extension",
      "Comparison of society amenities and connectivity",
      "Contact support with Piyush Bhardwaj (mentioned in customer reviews)"
    ],
    specs: [
      { label: "Contact", value: "+91 85068 67107" },
      { label: "Availability", value: "Open 24 hours" },
      { label: "Region", value: "Gaur City 2, Noida Extension" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "budget-based-property-assistance",
    number: "04",
    title: "Budget-Based Property Assistance",
    tagline: "Practical options aligned strictly with your target monthly or purchase budget.",
    summary: "We filter residential flats, 1 BHK units, and commercial spaces specifically around your budget range so you save time and review only realistic, high-value options in Ghaziabad 201009.",
    deliverables: [
      "Budget-matched property shortlists without unnecessary upselling",
      "Clear breakdown of rent, society charges, and deposit terms",
      "Value comparisons across 14th Avenue and adjacent avenues",
      "Flexible options for individuals, families, and businesses"
    ],
    specs: [
      { label: "Focus", value: "Budget-Based Property Assistance" },
      { label: "Location", value: "Gaur City 2, Ghaziabad – 201009" },
      { label: "Online Presence", value: "WhatsApp · Facebook · Google Maps" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "office-space-assistance",
    number: "05",
    title: "Office Space Assistance",
    tagline: "Commercial and workspace solutions in Gaur City 2 & Noida Extension.",
    summary: "Need a workspace, studio office, or commercial unit? Bhardwaj Properties offers office space assistance across Gaur City 2 and the Noida Extension corridor to help teams set up quickly.",
    deliverables: [
      "Compact office suites and multi-desk commercial spaces",
      "High-accessibility locations near 14th Avenue & Gaur Chowk",
      "Budget-aligned commercial lease options",
      "24/7 phone & WhatsApp assistance at +91 85068 67107"
    ],
    specs: [
      { label: "Phone Line", value: "+91 85068 67107" },
      { label: "Hours", value: "Open 24 hours" },
      { label: "Region", value: "Gaur City 2, Noida Extension" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85"
  }
];
