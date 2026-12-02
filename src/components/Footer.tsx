import React, { useState } from 'react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/studioData';
import { ArrowUp, X, ShieldCheck, FileText, Scale } from 'lucide-react';
import { Button } from './Button';

interface FooterProps {
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConsultation }) => {
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'rera' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] border-t border-[#F2EED8]/15 pt-20 pb-28 md:pb-16 px-6 lg:px-12 text-xs text-[#F2EED8]/65">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Call to Action Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-[#F2EED8]/10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E09290] font-mono font-bold block">
              Begin Your Property Search
            </span>
            <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F2EED8] font-normal leading-tight">
              Ready to find a home <br />
              <span className="italic font-serif text-[#E09290]">worth calling your own?</span>
            </h3>
            <p className="text-sm text-[#F2EED8]/75 font-light font-sans">
              Connect with Bhardwaj Properties (भारद्वाज प्रोपर्टीज) at 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India (Noida Extension region) — Open 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={onOpenConsultation}
              className="shadow-md text-center"
            >
              Book Consultation
            </Button>
            <Button
              variant="glass"
              size="md"
              href={getWhatsAppUrl()}
              target="_blank"
              className="text-center"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Studio Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="space-y-1">
              <span className="font-serif text-2xl tracking-[0.2em] uppercase text-[#F2EED8] block">
                {STUDIO_INFO.name}
              </span>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#F2EED8]/60 font-mono">
                {STUDIO_INFO.hindiName} · {STUDIO_INFO.eyebrow}
              </p>
            </div>
            <p className="text-xs text-[#F2EED8]/75 font-light max-w-sm leading-relaxed font-sans">
              Real Estate Consultant offering Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance in Gaur City 2, Noida Extension region.
            </p>
            <div className="pt-2 text-[11px] text-[#E09290] font-mono font-bold">
              Google Rating: 4.8/5 (202 reviews) · Open 24 hours
            </div>
          </div>

          {/* Micro-Markets */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Locations Covered
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">14th Avenue, Gaur City 2</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Noida Extension Region</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Gaur City 1 & Gaur Chowk</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Techzone 4 & Office Hubs</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Ghaziabad – 201009 Corridor</a></li>
            </ul>
          </div>

          {/* Advisory Services */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Business Services
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Residential Flat Rentals</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">1 BHK Flat Rentals</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Property Search Assistance</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Budget-Based Property Assistance</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Office Space Assistance</a></li>
              <li><a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-[#E09290] transition-colors">Call {STUDIO_INFO.displayPhone}</a></li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Office Address
            </p>
            <p className="text-xs text-[#F2EED8]/85 leading-relaxed">
              14th Avenue, Gaur City 2, <br />
              Ghaziabad, Uttar Pradesh – 201009, <br />
              India (Noida Extension region)
            </p>
            <p className="text-[11px] text-[#F2EED8]/60 pt-1 font-mono">
              Operating Hours: Open 24 hours
            </p>
            <p className="text-xs text-[#F2EED8] font-semibold">
              {STUDIO_INFO.displayPhone}
            </p>
            <p className="text-[11px] text-[#F2EED8]/70 font-sans">
              Online Presence: WhatsApp · Facebook · Google Maps
            </p>
            <p className="text-[11px] text-[#E09290] pt-1 font-mono">
              <a href={STUDIO_INFO.address.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                Google Maps Listing ↗
              </a>
            </p>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-10 border-t border-[#F2EED8]/10 space-y-4 font-sans text-[11px] leading-relaxed text-[#F2EED8]/60">
          <p>
            <strong className="text-[#F2EED8]/90 font-semibold">Bhardwaj Properties (भारद्वाज प्रोपर्टीज):</strong> Real Estate Consultant located at 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India (Noida Extension region). Google Rating: 4.8/5 (202 reviews). Open 24 hours. Services: Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, Office Space Assistance. Contact: +91 85068 67107. Business Contact: Piyush Bhardwaj (name mentioned in customer reviews; ownership not independently verified).
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-[11px] text-[#F2EED8]/75">
            <button
              onClick={() => setActiveLegalModal('privacy')}
              className="hover:text-[#E09290] transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-[#F2EED8]/25">·</span>
            <button
              onClick={() => setActiveLegalModal('terms')}
              className="hover:text-[#E09290] transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              Terms of Service
            </button>
            <span className="text-[#F2EED8]/25">·</span>
            <a
              href={STUDIO_INFO.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E09290] transition-colors underline-offset-4 hover:underline"
            >
              Google Maps Listing (4.8 ★ · 202 Reviews) ↗
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F2EED8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans">
          <p>© {new Date().getFullYear()} Bhardwaj Properties. 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India. Contact: +91 85068 67107.</p>

          <button
            onClick={scrollToTop}
            className="glass-button rounded-full px-4 py-2 flex items-center gap-1.5 text-[#F2EED8] transition-colors uppercase tracking-wider font-mono font-bold text-[10px]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Legal Dialog Modal */}
      {activeLegalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/85 backdrop-blur-xl animate-in fade-in duration-200 text-[#111111]">
          <div className="relative w-full max-w-2xl bg-[#FAF8EE] border border-[#111111]/15 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-y-auto max-h-[85vh]">
            <button
              onClick={() => setActiveLegalModal(null)}
              className="absolute top-5 right-5 p-2 rounded-full glass-button-light text-[#111111]/70 hover:text-[#111111] transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {activeLegalModal === 'privacy' && (
              <div className="space-y-5 text-left font-sans">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#E09290] font-bold">
                  <FileText className="w-4 h-4" />
                  <span>Privacy Policy</span>
                </div>
                <h3 className="font-serif text-3xl text-[#111111]">
                  Data Privacy & Protection
                </h3>
                <div className="space-y-3 text-xs text-[#111111]/80 leading-relaxed">
                  <p>
                    <strong>Bhardwaj Properties</strong> collects only necessary contact information (name, phone number, email address, and property preferences) submitted voluntarily through our consultation forms, phone inquiries, and WhatsApp channels.
                  </p>
                  <p>
                    <strong>Purpose of Data Collection:</strong> Your data is used exclusively to provide Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance in Gaur City 2 and the Noida Extension region.
                  </p>
                  <p>
                    <strong>No Spam or Third-Party Reselling:</strong> We do not sell, rent, or distribute your private contact details to unverified external marketing agencies.
                  </p>
                  <p>
                    <strong>Contact:</strong> For privacy requests or queries, reach out at <a href="tel:+918506867107" className="text-[#E09290] underline">+91 85068 67107</a> or visit 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India.
                  </p>
                </div>
              </div>
            )}

            {activeLegalModal === 'terms' && (
              <div className="space-y-5 text-left font-sans">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#E09290] font-bold">
                  <Scale className="w-4 h-4" />
                  <span>Terms of Service</span>
                </div>
                <h3 className="font-serif text-3xl text-[#111111]">
                  Real Estate Consultant Terms
                </h3>
                <div className="space-y-3 text-xs text-[#111111]/80 leading-relaxed">
                  <p>
                    <strong>Real Estate Consultant Services:</strong> Bhardwaj Properties provides Residential Flat Rentals, 1 BHK Flat Rentals, Property Search Assistance, Budget-Based Property Assistance, and Office Space Assistance across Gaur City 2 and the Noida Extension region.
                  </p>
                  <p>
                    <strong>Business Contact:</strong> Piyush Bhardwaj (name mentioned in customer reviews; ownership not independently verified).
                  </p>
                  <p>
                    <strong>Jurisdiction:</strong> All inquiries and real estate consultancy services are governed under the jurisdiction of Ghaziabad, Uttar Pradesh.
                  </p>
                </div>
              </div>
            )}

            {activeLegalModal === 'rera' && (
              <div className="space-y-5 text-left font-sans">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#E09290] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Business Profile</span>
                </div>
                <h3 className="font-serif text-3xl text-[#111111]">
                  Bhardwaj Properties Details
                </h3>
                <div className="space-y-3 text-xs text-[#111111]/80 leading-relaxed">
                  <div className="p-4 bg-[#F2EED8] rounded-xl border border-[#111111]/10 space-y-1">
                    <p className="font-mono text-xs text-[#111111]"><strong>Business Name:</strong> Bhardwaj Properties (भारद्वाज प्रोपर्टीज)</p>
                    <p className="font-mono text-xs text-[#E09290] font-bold"><strong>Google Rating:</strong> 4.8/5 (202 reviews)</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Address:</strong> 14th Avenue, Gaur City 2, Ghaziabad, Uttar Pradesh – 201009, India</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Hours:</strong> Open 24 hours</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Phone:</strong> +91 85068 67107</p>
                  </div>
                  <p>
                    Bhardwaj Properties assists clients in Gaur City 2 & the Noida Extension region with:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Residential Flat Rentals & 1 BHK Flat Rentals</li>
                    <li>Property Search Assistance</li>
                    <li>Budget-Based Property Assistance</li>
                    <li>Office Space Assistance</li>
                  </ul>
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-[#111111]/10 flex justify-end">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setActiveLegalModal(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

