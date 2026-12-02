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
    quote: "I have had a very pleasant experience with them. My house hunt was smooth. Saud was very courteous and pleasant in his conversations. I find that a rare quality in the real estate world. Highly recommend them.",
    author: "Victor Pillai",
    role: "Local Guide · 16 reviews",
    society: "Dhake Colony / Azad Nagar",
    location: "Andheri West, Mumbai",
    scope: "House Hunt & Smooth Relocation",
    rating: 5,
    highlight: "Courteous & Pleasant Conversations"
  },
  {
    id: "review-2",
    quote: "I had an excellent experience working with my estate agent Mr Mohammed Saud while searching for a studio apartment. From the very beginning, they were professional, responsive, and genuinely attentive to my requirements. They took the time to understand exactly what I was looking for.",
    author: "Shalini Bhaumik",
    role: "Verified Client · 4 reviews",
    society: "Sahakar Nagar / Andheri West",
    location: "Andheri West, Mumbai",
    scope: "Studio Apartment Finding",
    rating: 5,
    highlight: "Attentive & Highly Responsive"
  },
  {
    id: "review-3",
    quote: "Saud is a very professional agent. Not only did he show excellent properties, he also was kind enough to speak on our behalf to landlords. Always going to recommend him!",
    author: "Roshni Banerjee",
    role: "Local Guide · 9 reviews",
    society: "Apna Bazar Rd, Andheri West",
    location: "Andheri West, Mumbai",
    scope: "Flat Finding & Landlord Negotiation",
    rating: 5,
    highlight: "Advocacy with Landlords & Superb Properties"
  },
  {
    id: "review-4",
    quote: "Great service great experience with al-barkat team as my real estate advisor. Super helpful with all the work that comes along with moving into a new space. Your attention to detail in setting up my room was truly appreciated.",
    author: "Google Verified Reviewer",
    role: "Verified Client",
    society: "Lokhandwala / Andheri West",
    location: "Andheri West, Mumbai",
    scope: "Budget-Friendly Flat Finding",
    rating: 5,
    highlight: "Great Service & Attention to Detail"
  }
];
