export interface MaterialItem {
  id: string;
  category: string;
  label: string;
  sublabel: string;
  headline: string;
  description: string;
  imageUrl: string;
  finishes: string[];
  tactileFeel: string;
  recommendedUse: string;
  studioGuarantee: string;
}

export const MATERIALS_DATA: MaterialItem[] = [
  {
    id: "gaur-city-2",
    category: "GAUR CITY 2",
    label: "14th Avenue, Gaur City 2",
    sublabel: "Ghaziabad, Uttar Pradesh – 201009 · Noida Extension",
    headline: "Gated township living with immediate access to daily essentials, parks, and residential towers.",
    description: "Home to Bhardwaj Properties at 14th Avenue, Gaur City 2 offers well-planned high-rise residences, 1 BHK flat rentals, family apartments, and commercial convenience in the heart of Noida Extension.",
    imageUrl: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80",
    finishes: ["14th Avenue, Gaur City 2 office address", "1 BHK & residential flat rentals", "24/7 gated security & township amenities", "Schools, parks & daily retail inside township"],
    tactileFeel: "Organized township living with round-the-clock convenience",
    recommendedUse: "1 BHK flat rentals, 2 & 3 BHK residential flats",
    studioGuarantee: "Open 24 Hours · Property Search Assistance"
  },
  {
    id: "noida-extension",
    category: "NOIDA EXTENSION",
    label: "Noida Extension Region",
    sublabel: "Greater Noida West · Arterial Expressways",
    headline: "Expanding residential and commercial hub with strong connectivity to Noida and Ghaziabad.",
    description: "The Noida Extension region offers modern high-rise residential societies, budget-friendly 1 BHK and family flats, and growing commercial office corridors.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Wide arterial roads & expressway access", "Diverse budget-based flat rental options", "Close to Noida Sector 52 & Sector 62", "Growing retail, schools & healthcare hubs"],
    tactileFeel: "Modern high-rise lifestyle with accessible budgets",
    recommendedUse: "Budget-based 1, 2 & 3 BHK residential flat rentals",
    studioGuarantee: "Budget-Based Property Assistance"
  },
  {
    id: "gaur-city-1",
    category: "GAUR CITY 1",
    label: "Gaur City 1 & Gaur Chowk",
    sublabel: "Gaur Chowk · Mall & Commercial Hub",
    headline: "Vibrant township gateway connecting Gaur City 2, Noida, and Ghaziabad.",
    description: "Positioned right off Gaur Chowk, Gaur City 1 provides established residential avenues, shopping mall access, and seamless commuter routes across NCR.",
    imageUrl: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Immediate access to Gaur City Mall", "Direct connectivity via Gaur Chowk", "Established residential societies", "High availability of rental & office units"],
    tactileFeel: "Lively township center with retail and transit proximity",
    recommendedUse: "Residential flat rentals and commercial spaces",
    studioGuarantee: "Rated 4.8/5 across 202 Google Reviews"
  },
  {
    id: "techzone-4",
    category: "OFFICE HUBS",
    label: "Techzone 4 & Office Corridors",
    sublabel: "Noida Extension Commercial & IT Belt",
    headline: "Commercial towers and workspace hubs ideal for businesses and professionals.",
    description: "Techzone 4 and adjacent commercial pockets near Gaur City 2 feature modern office suites, co-working spaces, and commercial floors backed by our office space assistance.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Commercial towers & office suites", "Easy commute from 14th Avenue, Gaur City 2", "Options for startups, clinics & agencies", "Budget-aligned lease assistance"],
    tactileFeel: "Practical commercial infrastructure near residential hubs",
    recommendedUse: "Office space assistance & commercial rentals",
    studioGuarantee: "Dedicated Commercial & Office Guidance"
  },
  {
    id: "ghaziabad-corridor",
    category: "GHAZIABAD 201009",
    label: "Ghaziabad – 201009 Corridor",
    sublabel: "NH-24 · Crossings Republik & Vijay Nagar Link",
    headline: "Strategic residential belt linking Gaur City 2 with Ghaziabad and Delhi-NCR.",
    description: "Serving clients across the 201009 postal corridor with quick access to NH-24, railway connectivity, and peaceful residential sectors.",
    imageUrl: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Direct link to NH-24 & Delhi-Meerut Expressway", "Accessible 1 BHK & family apartments", "Established neighborhood infrastructure", "24-hour phone & WhatsApp consultation"],
    tactileFeel: "Well-connected NCR corridor with balanced rental value",
    recommendedUse: "Residential flat rentals & budget homes",
    studioGuarantee: "24/7 Support at +91 85068 67107"
  }
];
