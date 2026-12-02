import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from './Button';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface WhyEliteProps {
  onOpenConsultation: () => void;
}

export const WhyElite: React.FC<WhyEliteProps> = ({ onOpenConsultation }) => {
  const pillars = [
    {
      title: "Open 24 Hours",
      tagline: "Always available when you need assistance.",
      description: "Bhardwaj Properties operates 24 hours so you can reach out at +91 85068 67107 or WhatsApp anytime for property search and rental inquiries."
    },
    {
      title: "4.8 Google Rating",
      tagline: "202 Verified Reviews.",
      description: "Rated 4.8 out of 5 across 202 reviews on Google for residential flat rentals, 1 BHK flats, and office space assistance in Gaur City 2."
    },
    {
      title: "Budget-Based Assistance",
      tagline: "Properties matched to your exact budget.",
      description: "Dedicated budget-based property assistance ensuring you only view practical residential flats and office spaces that fit your target budget."
    },
    {
      title: "Gaur City 2 Focus",
      tagline: "14th Avenue & Noida Extension Region.",
      description: "Focused local knowledge across 14th Avenue, Gaur City 2, Ghaziabad – 201009, and surrounding Noida Extension corridors."
    }
  ];

  return (
    <section className="py-28 lg:py-36 px-6 lg:px-12 bg-[#F2EED8] border-t border-[#111111]/15 text-[#111111]">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Why Elite Grid */}
        <div className="space-y-16">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E09290]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/70 font-semibold font-sans">
                Chapter 06 · Real Estate Consultant Principles
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.05]">
              Advised transparently. <br />
              <span className="italic font-serif text-[#111111]/60">Chosen with certainty.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
              Bhardwaj Properties pairs local Gaur City 2 and Noida Extension knowledge with responsive, budget-based property search assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-8 bg-[#FAF8EE] border border-[#111111]/10 space-y-4 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#E09290] font-bold block">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-2xl text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#E09290] uppercase tracking-wider font-mono font-bold">
                    {pillar.tagline}
                  </p>
                  <p className="text-xs text-[#111111]/75 font-light leading-relaxed pt-2 font-sans">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#111111]/10 flex items-center gap-2 text-[11px] text-[#111111]/60 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E09290]" />
                  <span>Bhardwaj Properties Standard</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: About The Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-16 border-t border-[#111111]/15">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] text-[#E09290] block font-mono font-bold">
                About Bhardwaj Properties
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                Behind every home <br />
                <span className="italic font-serif text-[#111111]/60">is the right guidance.</span>
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#111111]/85 font-light leading-relaxed font-sans">
              Bhardwaj Properties (भारद्वाज प्रोपर्टीज) is a Real Estate Consultant specializing in Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance across Gaur City 2 and the Noida Extension region. Rated 4.8/5 across 202 Google reviews and open 24 hours.
            </p>

            <p className="text-xs sm:text-sm text-[#111111]/65 leading-relaxed font-sans">
              We are located at <strong className="text-[#111111] font-semibold">14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India</strong>. Business contact: Piyush Bhardwaj (name mentioned in customer reviews; ownership not independently verified). Listed on WhatsApp, Facebook, and Google Maps.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                variant="secondary"
                size="md"
                onClick={onOpenConsultation}
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Schedule Advisory Visit
              </Button>

              <Button
                variant="glass"
                size="md"
                href="#studio"
                className="text-[#111111] border-[#111111]/20 bg-[#FAF8EE]/75"
              >
                View Office Details
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#111111] border border-[#111111]/15 shadow-xl">
            <img
              src={getOptimizedImageUrl("https://images.unsplash.com/photo-1497366216548-37526070297c", 800)}
              srcSet={getImageSrcSet("https://images.unsplash.com/photo-1497366216548-37526070297c")}
              sizes="(max-width: 768px) 100vw, 600px"
              loading="lazy"
              decoding="async"
              alt="Bhardwaj Properties Office in Gaur City 2 Ghaziabad"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E09290] font-mono font-bold">
                  Office Location
                </p>
                <p className="font-serif text-xl text-[#F2EED8]">
                  14th Avenue, Gaur City 2
                </p>
                <p className="text-xs text-[#F2EED8]/70 font-sans">
                  Ghaziabad, Uttar Pradesh – 201009, India
                </p>
              </div>

              <div className="glass-badge text-xs text-[#111111] px-4 py-1.5 font-mono font-bold rounded-full">
                4.8 ★ (202 Reviews)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

