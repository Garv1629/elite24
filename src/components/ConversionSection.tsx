import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/studioData';
import { Button } from './Button';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface ConversionSectionProps {
  onOpenConsultation: () => void;
}

export const ConversionSection: React.FC<ConversionSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section className="relative py-28 lg:py-36 px-6 lg:px-12 bg-[#F2EED8] text-[#111111] overflow-hidden border-t border-[#111111]/15">
      {/* Background Architectural Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <img
          src={getOptimizedImageUrl("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c", 1000)}
          srcSet={getImageSrcSet("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c")}
          sizes="(max-width: 768px) 100vw, 1200px"
          loading="lazy"
          decoding="async"
          alt="Bhardwaj Properties residential and office spaces in Gaur City 2, Ghaziabad"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-grain opacity-40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-10">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 glass-badge rounded-full">
          <span className="w-2 h-2 rounded-full bg-[#E09290]" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#111111] font-mono font-bold">
            Chapter 10 · Next Steps
          </span>
        </div>

        {/* Big Editorial Headline */}
        <h2 className="font-serif text-5xl sm:text-7xl md:text-8xl leading-[1.03] tracking-tight font-normal text-[#111111]">
          “Let’s find a home <br />
          <span className="italic font-serif text-[#111111]/60">chosen with certainty.”</span>
        </h2>

        {/* Supporting Copy */}
        <p className="text-base sm:text-xl md:text-2xl text-[#111111]/80 font-light max-w-2xl mx-auto leading-relaxed font-sans">
          Share your preferred configuration, budget, and move-in timeline. Connect with Bhardwaj Properties at 14th Avenue, Gaur City 2, Ghaziabad – 201009 (Noida Extension region) — Open 24 hours.
        </p>

        {/* Primary and Secondary CTA buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Button
            variant="secondary"
            size="lg"
            onClick={onOpenConsultation}
            className="w-full sm:w-auto shadow-xl group"
            icon={<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
          >
            BOOK ADVISORY CALL
          </Button>

          <Button
            variant="glass"
            size="lg"
            href={getWhatsAppUrl("Hello Bhardwaj Properties team, I would like property search assistance in Gaur City 2, Noida Extension.")}
            target="_blank"
            className="w-full sm:w-auto text-[#111111] border-[#111111]/20 bg-[#FAF8EE]/75"
            icon={<MessageCircle className="w-4 h-4 text-[#E09290]" />}
            iconPosition="left"
          >
            WHATSAPP US
          </Button>
        </div>

        {/* Verified Location & Contact Strip */}
        <div className="pt-12 border-t border-[#111111]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#111111]/70 font-sans">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-[#111111] uppercase tracking-wider font-semibold font-mono">Office Location</p>
            <p>14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India</p>
          </div>
          <div className="space-y-1 text-center">
            <p className="text-[#111111] uppercase tracking-wider font-semibold font-mono">Operating Hours</p>
            <p>Open 24 hours</p>
          </div>
          <div className="space-y-1 text-center sm:text-right">
            <p className="text-[#111111] uppercase tracking-wider font-semibold font-mono">Direct Telephone</p>
            <a href={`tel:${STUDIO_INFO.phone}`} className="text-[#111111] font-semibold hover:text-[#E09290] hover:underline">
              {STUDIO_INFO.displayPhone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

