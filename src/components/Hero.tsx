import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { Button } from './Button';
import { getOptimizedImageUrl, getImageSrcSet } from '../utils/imageUrl';

interface HeroProps {
  onOpenConsultation: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onExploreWork }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Scroll scrub transformations (active on desktop, relaxed on mobile)
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.85, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.65]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-36 sm:pt-44 lg:pt-48 pb-16 px-6 lg:px-12 overflow-hidden bg-[#111111]"
    >
      {/* Cinematic Background Layer with Scroll-scrubbed scale & pan on desktop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={{
            scale: isMobile ? 1 : imageScale,
            y: isMobile ? '0%' : imageY,
          }}
          className="w-full h-full relative"
        >
          <img
            src={getOptimizedImageUrl("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0", 1920, 85)}
            srcSet={getImageSrcSet("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0")}
            sizes="100vw"
            alt="Bhardwaj Properties real estate consultant in Gaur City 2 Ghaziabad"
            className="w-full h-full object-cover object-center brightness-[0.88] contrast-[1.04]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          {/* Architectural Vignette */}
          <motion.div
            style={{ opacity: isMobile ? 0.45 : overlayOpacity }}
            className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/50 to-[#111111]/30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/60 via-transparent to-[#111111]/40" />
        </motion.div>
        {/* Grain layer placed outside transform to prevent re-rasterization */}
        <div className="absolute inset-0 bg-grain pointer-events-none opacity-40" />
      </div>

      {/* Center Cinematic Editorial Content */}
      <motion.div
        style={{
          y: isMobile ? '0%' : contentY,
          opacity: isMobile ? 1 : contentOpacity
        }}
        className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12 md:py-24"
      >
        <div className="max-w-5xl space-y-8">
          {/* Google Maps Verified Agent Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full bg-[#111111]/70 backdrop-blur-md border border-[#FAF8ED]/20 text-xs font-mono text-[#FAF8ED]"
          >
            <span className="text-[#E09290] font-bold">4.8 ★ (202 reviews)</span>
            <span className="text-[#FAF8ED]/40">·</span>
            <span className="font-sans font-medium">Real Estate Consultant</span>
            <span className="text-[#FAF8ED]/40">·</span>
            <span className="text-[#FAF8ED]/85">भारद्वाज प्रोपर्टीज</span>
          </motion.div>

          {/* High-Contrast Luxury Serif Headline with Clean Proportional Fit */}
          <h1 className="space-y-2 font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] leading-[1.05] tracking-tight font-normal text-[#F2EED8]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Homes{' '}
                <span className="italic font-normal font-serif text-[#E09290]">
                  worth
                </span>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                calling your own.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
            className="text-base sm:text-xl md:text-2xl text-[#F2EED8]/90 font-light max-w-2xl leading-relaxed font-sans"
          >
            Trusted Real Estate Consultant at 14th Avenue, Gaur City 2, Ghaziabad (Noida Extension region). Open 24 hours for Residential Flat Rentals, 1 BHK Flat Rentals, Budget-Based Property & Office Space Assistance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: 'easeOut' }}
            className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={onExploreWork}
              data-cursor="EXPLORE"
              className="group"
              icon={<ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />}
            >
              Explore Properties
            </Button>

            <Button
              variant="glass"
              size="lg"
              onClick={onOpenConsultation}
              data-cursor="CONSULT"
              className="group"
              icon={<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            >
              Book Advisory Call
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

