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
    id: "dhake-colony-residency",
    title: "Dhake Colony Residences",
    subTitle: "Apna Bazar Road · Andheri West",
    typology: "1, 2 & 3 BHK Flats",
    location: "Andheri West, Mumbai",
    area: "480 – 1,250 sq ft",
    year: "Immediate Move-in Available",
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Centrally positioned in Dhake Colony right on Apna Bazar Road. Al-Barkat Estate Agents provides verified options, direct landlord advocacy, and smooth relocation assistance.",
    direction: "Prime Andheri West address: 4RHJ+6W Mumbai. Walking distance to Azad Nagar Metro, vibrant markets, and quiet residential colonies.",
    materials: ["Dhake Colony", "Apna Bazar Rd", "4.7 ★ Rating", "Budget-Friendly"],
    keyFeatures: [
      "Direct walking access to Apna Bazar market and daily essentials",
      "Assisted visits & room setup attention by Mr Mohammed Saud",
      "Quiet residential society with 24/7 security & water supply",
      "Seamless connectivity to Azad Nagar Metro & Link Road"
    ],
    rooms: [
      {
        name: "Studio & 1 BHK Smart Flat",
        description: "Well-ventilated layout with functional kitchenette and pleasant natural light, perfect for working professionals.",
        imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        details: ["480 sq ft Usable Carpet", "Ready to Move", "Immediate Possession"]
      },
      {
        name: "2 BHK Spacious Home",
        description: "Spacious living and dining layout with master bedroom wardrobe and cross ventilation.",
        imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
        details: ["750 sq ft Usable Carpet", "Budget-Friendly Terms", "Family Society"]
      },
      {
        name: "3 BHK Family Suite",
        description: "Expansive 3-bedroom apartment with dedicated balconies, ideal for families seeking long-term living.",
        imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        details: ["1,250 sq ft Usable Carpet", "Reserved Parking", "Peaceful Colony"]
      }
    ],
    testimonial: {
      quote: "My house hunt was smooth. Saud was very courteous and pleasant in his conversations. I find that a rare quality in the real estate world. Highly recommend them.",
      client: "Victor Pillai",
      society: "Dhake Colony, Andheri West"
    }
  },
  {
    id: "lokhandwala-heights",
    title: "Lokhandwala Heights",
    subTitle: "Lokhandwala Complex · Andheri West",
    typology: "2, 3 & 4 BHK Residences",
    location: "Lokhandwala, Mumbai",
    area: "850 – 1,850 sq ft",
    year: "Ready to Move",
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80",
    aspect: "portrait",
    brief: "An upscale residential address in Lokhandwala Complex offering spacious layouts, high-street dining proximity, and dedicated real estate guidance by Al-Barkat Estate Agents.",
    direction: "Cosmopolitan community living close to Joggers Park, high-street cafes, and premier Mumbai entertainment hubs.",
    materials: ["Lokhandwala Complex", "Andheri West", "Verified Society", "Prime Location"],
    keyFeatures: [
      "Steps from Lokhandwala market and celebrity high-street dining",
      "Modern gated society with lift, security & reserved parking",
      "Courteous landlord negotiations and transparent agreement terms",
      "Top choice for media executives, artists, and families"
    ],
    rooms: [
      {
        name: "2 BHK Contemporary Apartment",
        description: "Tastefully finished 2 BHK residence with imported marble flooring and modular kitchen.",
        imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        details: ["850 sq ft Carpet", "Modern Society", "24/7 Security"]
      },
      {
        name: "3 BHK Premium Residence",
        description: "Expansive 3 BHK home featuring double master suites, open city views, and dedicated parking.",
        imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        details: ["1,350 sq ft Carpet", "Balcony Deck", "Prime Lokhandwala"]
      }
    ],
    testimonial: {
      quote: "Saud is a very professional agent. Not only did he show excellent properties, he also was kind enough to speak on our behalf to landlords. Always going to recommend him!",
      client: "Roshni Banerjee",
      society: "Lokhandwala, Andheri West"
    }
  },
  {
    id: "azad-nagar-studios",
    title: "Azad Nagar Studios & Suites",
    subTitle: "Metro Line 1 Corridor · Azad Nagar",
    typology: "Studio Apartments & 1 BHK",
    location: "Azad Nagar, Mumbai",
    area: "350 – 620 sq ft",
    year: "Ready for Possession",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    aspect: "wide",
    brief: "Ideal studio apartments and smart flats near Azad Nagar Metro Station. Fast transit, budget-friendly options, and attentive assistance by Mr. Mohammed Saud.",
    direction: "Immediate walking access to Azad Nagar Metro station connecting Versova and Ghatkopar corridors.",
    materials: ["Azad Nagar", "Metro Line 1", "Studio Apartments", "Quick Response"],
    keyFeatures: [
      "2 minutes from Azad Nagar Metro Station Line 1",
      "Dedicated flat finding matching exact student & professional budgets",
      "Assistance with police verification, NOC, and registered agreements",
      "High tenant satisfaction with attentive post-move support"
    ],
    rooms: [
      {
        name: "Cozy Studio Apartment",
        description: "Functional and cozy studio flat with compact kitchen and clean modern bathroom.",
        imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        details: ["350 sq ft Carpet", "Budget-Friendly", "Near Metro"]
      },
      {
        name: "1 BHK Urban Suite",
        description: "Smartly planned 1 BHK flat with separate bedroom, airy living area, and daily market convenience.",
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        details: ["520 sq ft Carpet", "Airy & Well-Lit", "Gated Security"]
      }
    ],
    testimonial: {
      quote: "I had an excellent experience working with my estate agent Mr Mohammed Saud while searching for a studio apartment. From the very beginning, they were professional, responsive, and genuinely attentive to my requirements.",
      client: "Shalini Bhaumik",
      society: "Azad Nagar, Andheri West"
    }
  },
  {
    id: "versova-coastal-homes",
    title: "Versova Coastal Homes",
    subTitle: "Yari Road · Versova Beach Corridor",
    typology: "2 & 3 BHK Seaside Flats",
    location: "Versova, Mumbai",
    area: "780 – 1,450 sq ft",
    year: "Ready to Move",
    heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    aspect: "landscape",
    brief: "Relaxed coastal residential living near Versova beach. Verified paperwork, quiet societies, and courteous representation by the Al-Barkat team.",
    direction: "Serene seaside atmosphere with artisan cafes, Versova beach, and close Metro connectivity.",
    materials: ["Versova Beach", "Yari Road", "Quiet Societies", "Landlord Advocacy"],
    keyFeatures: [
      "Walking access to Versova beachfront promenade and cafes",
      "Quiet residential society with ample trees & sea breeze",
      "Direct negotiation with verified owners for transparent agreements",
      "Full assistance from first viewing to key handover"
    ],
    rooms: [
      {
        name: "2 BHK Breezy Coastal Flat",
        description: "Serene 780 sq ft flat with natural cross-ventilation, open layout, and quiet surroundings.",
        imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
        details: ["780 sq ft Carpet", "Sea Breeze", "Quiet Lane"]
      },
      {
        name: "3 BHK Seaside Residence",
        description: "1,450 sq ft spacious residence with double balconies and calm residential ambiance.",
        imageUrl: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        details: ["1,450 sq ft Carpet", "Balcony Views", "Covered Parking"]
      }
    ],
    testimonial: {
      quote: "Great service great experience with al-barkat team as my real estate advisor. Super helpful with all the work that comes along with moving into a new space.",
      client: "Google Verified Reviewer",
      society: "Versova, Andheri West"
    }
  }
];
