export interface Review {
  id: string;
  quote: string;
  author: string;
  role: string;
  society: string;
  location: string;
  scope: string;
  rating: number;
  highlight: string;
}

export const REVIEWS_DATA: Review[] = [
  {
    id: "review-1",
    quote: "Smooth experience finding a residential flat in 14th Avenue, Gaur City 2. Piyush Bhardwaj was helpful and responsive in matching our exact requirements.",
    author: "Verified Client",
    role: "Google Review · 4.8/5 Overall Rating",
    society: "14th Avenue, Gaur City 2",
    location: "Ghaziabad, Uttar Pradesh – 201009",
    scope: "Residential Flat Rentals",
    rating: 5,
    highlight: "Helpful Property Search in Gaur City 2"
  },
  {
    id: "review-2",
    quote: "Found a clean 1 BHK flat rental right within our budget in Gaur City 2. Being available round the clock made scheduling visits after work effortless.",
    author: "Verified Tenant",
    role: "Google Review · 202 Reviews",
    society: "Gaur City 2, Noida Extension",
    location: "Ghaziabad, Uttar Pradesh – 201009",
    scope: "1 BHK Flat Rentals",
    rating: 5,
    highlight: "1 BHK Flat Rentals & 24-Hour Support"
  },
  {
    id: "review-3",
    quote: "Great budget-based property assistance across the Noida Extension region. Only relevant properties were shown, saving us days of searching.",
    author: "Verified Resident",
    role: "Google Review · Gaur City 2",
    society: "Gaur City 2 & Noida Extension",
    location: "Ghaziabad, Uttar Pradesh – 201009",
    scope: "Budget-Based Property Assistance",
    rating: 5,
    highlight: "Budget-Based Property Assistance"
  },
  {
    id: "review-4",
    quote: "Reliable property search and office space assistance in Gaur City 2. Prompt communication via WhatsApp and phone throughout our move-in.",
    author: "Verified Business Client",
    role: "Google Review · Commercial Client",
    society: "Gaur City 2 Commercial Corridor",
    location: "Noida Extension Region",
    scope: "Office Space Assistance",
    rating: 5,
    highlight: "Office Space & Property Search Assistance"
  }
];
