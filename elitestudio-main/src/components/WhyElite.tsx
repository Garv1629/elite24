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
      title: "Courteous & Pleasant Service",
      tagline: "Rare quality in the real estate world.",
      description: "Our clients consistently highlight Mr. Mohammed Saud and the Al-Barkat team for courteous, pleasant, and respectful conversations throughout the house hunt."
    },
    {
      title: "4.7 Google Rating",
      tagline: "102 Verified Client Reviews.",
      description: "Highly rated by local guides and homeowners. Proven excellence in flat finding, studio apartments, and client satisfaction in Andheri West."
    },
    {
      title: "Landlord Advocacy",
      tagline: "Speaking on your behalf with landlords.",
      description: "We do not just show properties; we advocate for our clients with landlords to secure fair terms, smooth move-ins, and comfortable living spaces."
    },
    {
      title: "Andheri West Focus",
      tagline: "Dhake Colony, Azad Nagar & Sahakar Nagar.",
      description: "Hyper-local micro-market knowledge across Apna Bazar Rd, Lokhandwala, DN Nagar, and Mumbai's Western Suburbs for budget-friendly homes."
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
                Chapter 06 · Verified Advisory Principles
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#111111] font-normal leading-[1.05]">
              Advised transparently. <br />
              <span className="italic font-serif text-[#111111]/60">Purchased with certainty.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#111111]/80 font-light leading-relaxed font-sans">
              Al-Barkat Estate Agents pairs deep Andheri West micro-market intelligence with dedicated client advocacy and smooth house hunting.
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
                  <span>Guaranteed Al-Barkat Standard</span>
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
                The Al-Barkat Philosophy
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl text-[#111111] leading-tight">
                Behind every home <br />
                <span className="italic font-serif text-[#111111]/60">is a family's future.</span>
              </h3>
            </div>

            <p className="text-sm sm:text-base text-[#111111]/85 font-light leading-relaxed font-sans">
              Al-Barkat Estate Agents (अल-बरकत एस्टेट एजेंट्स) is an Andheri West, Mumbai-based real estate advisory firm specializing in residential flats, studio apartments, and family house hunts across Mumbai's Western Suburbs. Rated 4.7 stars across 102 verified Google reviews, we bring courteous conversations, honest landlord negotiations, and attentive guidance under one roof.
            </p>

            <p className="text-xs sm:text-sm text-[#111111]/65 leading-relaxed font-sans">
              We operate our office at <strong className="text-[#111111] font-semibold">Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai 400053</strong>. Led by Mr. Mohammed Saud, our team provides attentive property hunting, smooth transitions, and reliable advice.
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
              alt="Al-Barkat Estate Agents Office in Andheri West Mumbai"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#E09290] font-mono font-bold">
                  Office Location
                </p>
                <p className="font-serif text-xl text-[#F2EED8]">
                  Apna Bazar Rd, Dhake Colony
                </p>
                <p className="text-xs text-[#F2EED8]/70 font-sans">
                  Andheri West, Mumbai, Maharashtra 400053
                </p>
              </div>

              <div className="glass-badge text-xs text-[#111111] px-4 py-1.5 font-mono font-bold rounded-full">
                4.7 ★ (102 Reviews)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

