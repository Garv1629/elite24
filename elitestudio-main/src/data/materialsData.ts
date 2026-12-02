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
    id: "dhake-colony",
    category: "ANDHERI WEST",
    label: "Dhake Colony & Apna Bazar",
    sublabel: "Apna Bazar Rd · Azad Nagar · Sahakar Nagar",
    headline: "Prime residential tranquility with immediate walking access to Apna Bazar and Azad Nagar.",
    description: "Located at the heart of Andheri West, Dhake Colony offers a peaceful residential atmosphere with bustling daily markets, easy connectivity to the Metro, and prime flats and studio apartments.",
    imageUrl: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Immediate access to Apna Bazar market", "Walking distance to Azad Nagar Metro", "Quiet residential colonies & societies", "Home to Al-Barkat Estate Agents office"],
    tactileFeel: "Serene neighborhood living with vibrant local convenience",
    recommendedUse: "Studio apartments, 1 BHK & 2 BHK residential flats",
    studioGuarantee: "Verified Properties & Direct Landlord Coordination"
  },
  {
    id: "azad-nagar",
    category: "ANDHERI WEST",
    label: "Azad Nagar Corridor",
    sublabel: "Metro Line 1 · Veera Desai Road Junction",
    headline: "Rapid transit connectivity and vibrant commercial avenues in Western Mumbai.",
    description: "Azad Nagar is celebrated for its strategic Metro station on Line 1 connecting seamlessly between Versova and Ghatkopar, surrounded by premium societies, gyms, cafes, and healthcare.",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Azad Nagar Metro Line 1 station", "Proximity to Veera Desai commercial hub", "Dense retail, educational, and healthcare ecosystem", "High demand for rental flats & studios"],
    tactileFeel: "Connected urban lifestyle with rapid transit",
    recommendedUse: "Executive 1, 2 & 3 BHK flats & studio apartments",
    studioGuarantee: "Attentive House Hunting & Landlord Advocacy"
  },
  {
    id: "lokhandwala",
    category: "WESTERN SUBURBS",
    label: "Lokhandwala Complex",
    sublabel: "Celebrity High Street · Market · Joggers Park",
    headline: "Mumbai's premier cosmopolitan enclave for lifestyle, dining, and culture.",
    description: "Lokhandwala Complex offers high-energy high-street shopping, upscale dining, and iconic residential towers. The top choice for media professionals, actors, and corporate executives.",
    imageUrl: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Lokhandwala high-street shopping & dining", "Green avenues & Joggers Park", "Cosmopolitan community & premium towers", "Excellent rental yields and demand"],
    tactileFeel: "Vibrant high-street lifestyle and premium residences",
    recommendedUse: "Modern 2, 3 & 4 BHK apartments and penthouses",
    studioGuarantee: "Smooth Relocation & Courteous Advisory"
  },
  {
    id: "sahakar-nagar",
    category: "ANDHERI WEST",
    label: "Sahakar Nagar & D.N. Nagar",
    sublabel: "Link Road · D.N. Nagar Metro Interchange",
    headline: "Strategic hub connecting New Link Road, SV Road, and Western Express Highway.",
    description: "Sahakar Nagar provides quiet family residential living within walking distance of D.N. Nagar Metro hub and major schools, colleges, and medical centers.",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Walk to D.N. Nagar Metro interchange", "Direct link to New Link Road & SV Road", "Reputed schools and multi-specialty hospitals", "Budget-friendly flat finding"],
    tactileFeel: "Peaceful family living with central connectivity",
    recommendedUse: "1, 2 & 3 BHK family homes in established societies",
    studioGuarantee: "Quick Response & Honest Price Negotiations"
  },
  {
    id: "versova",
    category: "COASTAL CORRIDOR",
    label: "Versova & Beach Corridor",
    sublabel: "Yari Road · Versova Beach · Metro Terminal",
    headline: "Artistic seaside enclaves with relaxed coastal ambiance and cafes.",
    description: "From the quiet lanes of Yari Road to the beachfront, Versova is renowned for its bohemian cafes, creative community, and breezy coastal apartments.",
    imageUrl: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80",
    finishes: ["Versova Beach promenade & sea views", "Artisan cafes and creative cultural hub", "Terminal station for Metro Line 1", "Charming residential societies"],
    tactileFeel: "Relaxed coastal serenity with creative community vibe",
    recommendedUse: "Sea-facing flats, charming studios & 2-3 BHK homes",
    studioGuarantee: "Dedicated Representation by Mohammed Saud"
  }
];
