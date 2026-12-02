export interface ProjectRoom {
  name: string;
  description: string;
  imageUrl: string;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  subTitle: string;
  typology: string;
  location: string;
  area: string;
  year: string;
  heroImage: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  brief: string;
  direction: string;
  materials: string[];
  keyFeatures: string[];
  rooms: ProjectRoom[];
  testimonial?: {
    quote: string;
    client: string;
    society: string;
  };
}

export const PROJECTS_DATA: Project[] = [
  {
    id: "14th-avenue-gaur-city-2",
    title: "14th Avenue · 1 BHK Flat Rentals",
    subTitle: "14th Avenue, Gaur City 2 · Noida Extension",
    typology: "1 BHK Flat Rentals",
    location: "Gaur City 2, Ghaziabad",
    area: "525 – 750 sq ft",
    year: "Immediate Move-in Available",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Located directly at 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009. Bhardwaj Properties provides verified 1 BHK flat rentals, budget-based options, and dedicated property search assistance.",
    direction: "Prime Gaur City 2 address in the Noida Extension region with daily markets, parks, and 24-hour gated society convenience.",
    materials: ["14th Avenue", "Gaur City 2", "1 BHK Rentals", "Budget-Based"],
    keyFeatures: [
      "Well-planned 1 BHK flat rentals in 14th Avenue, Gaur City 2",
      "Open 24 hours advisory & property search assistance",
      "Gated township with 24/7 security, power backup & water supply",
      "Close proximity to Gaur Chowk and Noida Extension expressways"
    ],
    rooms: [
      {
        name: "1 BHK Smart Rental Flat",
        description: "Well-ventilated 1 BHK layout with functional kitchen and natural light, ideal for working professionals and small families.",
        imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        details: ["525 – 650 sq ft", "1 BHK Flat Rental", "Ready to Move"]
      },
      {
        name: "1 BHK + Study Option",
        description: "Flexible living and dining configuration with dedicated workspace corner and balcony view.",
        imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
        details: ["700 – 750 sq ft", "Budget-Based Terms", "Gated Society"]
      },
      {
        name: "Furnished 1 BHK Unit",
        description: "Move-in ready 1 BHK flat with essential wardrobes, modular kitchen fittings, and township amenities.",
        imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        details: ["Immediate Possession", "24/7 Township Security", "14th Avenue"]
      }
    ],
    testimonial: {
      quote: "Smooth property search experience in 14th Avenue, Gaur City 2. Piyush Bhardwaj helped us shortlist a great 1 BHK flat right within our budget.",
      client: "Verified Client (Google Review)",
      society: "14th Avenue, Gaur City 2"
    }
  },
  {
    id: "gaur-city-2-residential",
    title: "Gaur City 2 Residential Flats",
    subTitle: "Gaur City 2 · Noida Extension Region",
    typology: "Residential Flat Rentals (2 & 3 BHK)",
    location: "Gaur City 2, Noida Extension",
    area: "900 – 1,550 sq ft",
    year: "Ready to Move",
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
    aspect: "portrait",
    brief: "Spacious residential flat rentals across Gaur City 2 avenues, offering modern family societies, green parks, schools, and guided property search assistance from Bhardwaj Properties.",
    direction: "Integrated township living in Gaur City 2, Ghaziabad – 201009 with schools, malls, clinics, and high-street retail nearby.",
    materials: ["Gaur City 2", "Residential Rentals", "Family Societies", "4.8 ★ Rated"],
    keyFeatures: [
      "Curated 2 & 3 BHK residential flat rentals across Gaur City 2",
      "Budget-based property matching tailored to family requirements",
      "Modern high-rise towers with lift, park & covered parking",
      "24-hour assistance for visits and documentation"
    ],
    rooms: [
      {
        name: "2 BHK Family Rental Flat",
        description: "Bright 2 BHK residential apartment with balcony, modular kitchen, and peaceful society views.",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        details: ["900 – 1,150 sq ft", "Family Society", "24/7 Security"]
      },
      {
        name: "3 BHK Spacious Residence",
        description: "Expansive 3 BHK residential flat featuring airy bedrooms, multiple balconies, and dedicated parking.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        details: ["1,350 – 1,550 sq ft", "Park Facing Options", "Gaur City 2"]
      }
    ],
    testimonial: {
      quote: "Very responsive team and open round the clock for site visits. Found a verified residential flat in Gaur City 2 without hassle.",
      client: "Verified Client (Google Review)",
      society: "Gaur City 2, Ghaziabad"
    }
  },
  {
    id: "noida-extension-budget",
    title: "Noida Extension Budget Homes",
    subTitle: "Gaur City 2 & Surrounding Sectors · Ghaziabad 201009",
    typology: "Budget-Based 1 & 2 BHK Flats",
    location: "Noida Extension Region",
    area: "500 – 1,050 sq ft",
    year: "Budget-Based Options",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Dedicated budget-based property assistance across Gaur City 2 and the wider Noida Extension region. Compare value-for-money 1 BHK and 2 BHK flats aligned to your exact monthly budget.",
    direction: "Practical connectivity to Noida Sector 52, Sector 62, NH-24, and Greater Noida West commercial hubs.",
    materials: ["Budget-Based", "Noida Extension", "1 & 2 BHK", "Property Search"],
    keyFeatures: [
      "Tailored property search assistance filtered by your exact budget",
      "Multiple 1 BHK and 2 BHK rental options ready for immediate viewing",
      "Transparent terms and clear owner coordination",
      "Round-the-clock availability (Open 24 hours)"
    ],
    rooms: [
      {
        name: "Budget 1 BHK Apartment",
        description: "Cost-effective 1 BHK flat rental with clean modern fittings and convenient daily-needs access.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        details: ["500 – 620 sq ft", "Budget-Friendly", "Gaur City 2"]
      },
      {
        name: "Value 2 BHK Residential Flat",
        description: "Well-maintained 2 BHK unit balancing spacious interiors and economical monthly rent.",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        details: ["850 – 1,050 sq ft", "Airy & Well-Lit", "Gated Security"]
      }
    ],
    testimonial: {
      quote: "Great budget-based property assistance in the Noida Extension region. Piyush Bhardwaj understood our requirements quickly.",
      client: "Verified Client (Google Review)",
      society: "Noida Extension, Ghaziabad"
    }
  },
  {
    id: "gaur-city-office-spaces",
    title: "Gaur City Commercial & Office Suites",
    subTitle: "Gaur City 2 & Noida Extension Commercial Hubs",
    typology: "Office Space Assistance & Commercial",
    location: "Gaur City 2, Noida Extension",
    area: "350 – 2,200 sq ft",
    year: "Immediate Lease / Occupancy",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    aspect: "landscape",
    brief: "Dedicated office space assistance for startups, consultants, clinics, and businesses seeking accessible commercial suites in Gaur City 2 and the Noida Extension corridor.",
    direction: "High-visibility commercial access near 14th Avenue, Gaur Chowk, and Noida Extension arterial roads.",
    materials: ["Office Space", "Commercial Suites", "Gaur City 2", "Open 24 Hours"],
    keyFeatures: [
      "Office space assistance for teams, clinics, and independent practices",
      "Options ranging from compact cabins to open-floor commercial suites",
      "Budget-aligned lease terms and quick site tour scheduling",
      "Direct connectivity to Ghaziabad, Noida & Greater Noida West"
    ],
    rooms: [
      {
        name: "Compact Office Studio",
        description: "Practical 350–600 sq ft commercial workspace suited for consultants, agencies, and remote-hybrid teams.",
        imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        details: ["350 – 600 sq ft", "High-Speed Ready", "Prime Access"]
      },
      {
        name: "Multi-Desk Commercial Suite",
        description: "Flexible 1,000–2,200 sq ft office floorplate with reception zone, meeting room potential, and parking.",
        imageUrl: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
        details: ["1,000 – 2,200 sq ft", "Commercial Tower", "Visitor Parking"]
      }
    ],
    testimonial: {
      quote: "Helpful office space assistance in Gaur City 2. Quick coordination and clear options suited to our team size and budget.",
      client: "Verified Client (Google Review)",
      society: "Gaur City 2, Noida Extension"
    }
  }
];
