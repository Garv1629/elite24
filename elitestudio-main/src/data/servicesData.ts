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
    id: "zero-brokerage-advisory",
    number: "01",
    title: "Flat Finding & Property Advisory",
    tagline: "Dedicated representation with courteous guidance.",
    summary: "We represent clients seeking flats and studio apartments with genuine attention to requirements. Our team, led by Mr. Mohammed Saud, provides transparent property options and honest landlord negotiations.",
    deliverables: [
      "Attentive search for budget-friendly flats and studio apartments",
      "Transparent price and deposit terms with no hidden surprises",
      "Direct discussions and advocacy on your behalf with landlords",
      "Quick response and smooth relocation into your new space"
    ],
    specs: [
      { label: "Advisory Service", value: "Dedicated Real Estate Agent" },
      { label: "Coverage", value: "Andheri West & Mumbai Western Suburbs" },
      { label: "Lead Advisor", value: "Mr Mohammed Saud (Saud)" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "maharera-due-diligence",
    number: "02",
    title: "Property Verification & Documentation",
    tagline: "Verified properties and clear terms before you commit.",
    summary: "Rigorous verification for absolute peace of mind. Al-Barkat Estate Agents verifies title ownership, society NOC guidelines, and agreement terms so your move is seamless and worry-free.",
    deliverables: [
      "Property ownership and society document verification",
      "Clear terms for rental agreements and sale deeds",
      "Scrutiny of maintenance, parking, and building amenities",
      "Assistance with police verification and registered agreements"
    ],
    specs: [
      { label: "Agency", value: "Al-Barkat Estate Agents" },
      { label: "Rating", value: "4.7 ★ (102 Google Reviews)" },
      { label: "Client Assurance", value: "100% Attentive & Verified Service" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "assisted-site-visits",
    number: "03",
    title: "Assisted Property Visits & Room Inspection",
    tagline: "Chaperoned property visits with an experienced advisor.",
    summary: "Never hunt for a house alone. An Al-Barkat real estate advisor coordinates your property visits, inspects room layout efficiency, evaluates natural light and ventilation, and assists with landlord discussions.",
    deliverables: [
      "Scheduled visits at your convenient time across Andheri West",
      "Room inspection (layout, ventilation, furnishing condition)",
      "Attention to detail in setting up your space",
      "Landlord advocacy and courteous negotiation"
    ],
    specs: [
      { label: "Chaperoned Visits", value: "Dedicated Real Estate Agent" },
      { label: "Transit Logistics", value: "Coordinated Visits across Andheri West" },
      { label: "Service Quality", value: "Courteous & Pleasant Conversations" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "micro-market-research",
    number: "04",
    title: "Micro-Market Neighborhood Intelligence",
    tagline: "Local insights across Apna Bazar, Azad Nagar, Sahakar Nagar & Lokhandwala.",
    summary: "House hunting should be guided by local neighborhood knowledge. We provide detailed micro-market insights covering Metro connectivity, daily markets, schools, and rental trends across Andheri West.",
    deliverables: [
      "Hyper-local market rent and price trend analysis",
      "Proximity to Azad Nagar & D.N. Nagar Metro stations",
      "Neighborhood livability (markets, cafes, transit, safety)",
      "Curated options for budget-friendly homes"
    ],
    specs: [
      { label: "Localities", value: "Dhake Colony, Azad Nagar, Sahakar Nagar, Lokhandwala" },
      { label: "Focus", value: "Flat Finding & Studio Apartments" },
      { label: "Office", value: "Apna Bazar Rd, Andheri West" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85"
  },
  {
    id: "loan-documentation-support",
    number: "05",
    title: "Smooth Move-In & Registration Support",
    tagline: "End-to-end assistance from property selection to move-in.",
    summary: "Super helpful with all the work that comes along with moving into a new space. We assist with registration, society paperwork, utility setup, and seamless handover.",
    deliverables: [
      "Direct assistance with agreement registration in Mumbai",
      "Support with moving in and space handover",
      "Society approvals and landlord liaison",
      "Ongoing advisory for all your real estate needs"
    ],
    specs: [
      { label: "Phone Line", value: "083691 32945" },
      { label: "Hours", value: "Open · Closes 7:30 pm" },
      { label: "Support", value: "Smooth Relocation & Move-In Support" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85"
  }
];
