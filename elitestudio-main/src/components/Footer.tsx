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
              Visit our office at Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai, or schedule an assisted property visit across Andheri West, Lokhandwala & Versova.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={onOpenConsultation}
              className="shadow-md text-center"
            >
              Book Advisory Consultation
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
                {STUDIO_INFO.eyebrow}
              </p>
            </div>
            <p className="text-xs text-[#F2EED8]/75 font-light max-w-sm leading-relaxed font-sans">
              Trusted real estate agency, flat finding, budget-friendly homes, and residential property advisory across Andheri West and Western Suburbs of Mumbai.
            </p>
            <div className="pt-2 text-[11px] text-[#E09290] font-mono font-bold">
              Google Maps: 4.7 ★ (102 Reviews) · Real Estate Agent
            </div>
          </div>

          {/* Micro-Markets */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Prime Micro-Markets
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Dhake Colony & Apna Bazar</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Azad Nagar Corridor</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Lokhandwala Complex</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Sahakar Nagar & D.N. Nagar</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Versova & Beach Corridor</a></li>
              <li><a href="#materials" className="hover:text-[#E09290] transition-colors">Andheri West Prime</a></li>
            </ul>
          </div>

          {/* Advisory Services */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Advisory Services
            </p>
            <ul className="space-y-2 text-xs text-[#F2EED8]/70">
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Flat Finding & Advisory</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Property Verification & NOC</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Assisted Site Visits</a></li>
              <li><a href="#estimator" className="hover:text-[#E09290] transition-colors">Budget & Price Estimator</a></li>
              <li><a href="#services" className="hover:text-[#E09290] transition-colors">Move-In & Handover Support</a></li>
              <li><a href={`tel:${STUDIO_INFO.phone}`} className="hover:text-[#E09290] transition-colors">Direct Desk ({STUDIO_INFO.displayPhone})</a></li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3 font-sans">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2EED8] font-bold font-mono">
              Office Address
            </p>
            <p className="text-xs text-[#F2EED8]/85 leading-relaxed">
              Apna Bazar Rd, Dhake Colony, <br />
              Sahakar Nagar, Azad Nagar, <br />
              Andheri West, Mumbai 400053
            </p>
            <p className="text-[11px] text-[#F2EED8]/60 pt-1 font-mono">
              Mon – Sun: 10:00 AM – 7:30 PM
            </p>
            <p className="text-xs text-[#F2EED8] font-semibold">
              {STUDIO_INFO.displayPhone}
            </p>
            <p className="text-[11px] text-[#E09290] pt-1 font-mono">
              <a href="https://maps.google.com/?q=Al-Barkat+Estate+Agents+Andheri+West+Mumbai" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Google Maps Profile ↗
              </a>
            </p>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-10 border-t border-[#F2EED8]/10 space-y-4 font-sans text-[11px] leading-relaxed text-[#F2EED8]/60">
          <p>
            <strong className="text-[#F2EED8]/90 font-semibold">Al-Barkat Estate Agents:</strong> Al-Barkat Estate Agents (अल-बरकत एस्टेट एजेंट्स) is a premier real estate advisory firm located at Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai, Maharashtra 400053. Rated 4.7 stars across 102 verified reviews, specializing in flat finding, budget-friendly homes, studio apartments, and residential properties across Andheri West and Mumbai's Western Suburbs. Contact: 083691 32945.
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
              href="https://maps.google.com/?q=Al-Barkat+Estate+Agents+Andheri+West+Mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E09290] transition-colors underline-offset-4 hover:underline"
            >
              Verified Google Listing (4.7 ★) ↗
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#F2EED8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-sans">
          <p>© {new Date().getFullYear()} Al-Barkat Estate Agents. All rights reserved. Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai 400053. Phone: 083691 32945.</p>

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
                    <strong>Al-Barkat Estate Agents</strong> operates in accordance with applicable data privacy regulations across India. We collect only necessary contact information (name, phone number, email address, and property preferences) submitted voluntarily through our consultation forms, phone inquiries, and WhatsApp channels.
                  </p>
                  <p>
                    <strong>Purpose of Data Collection:</strong> Your data is used exclusively to facilitate personalized real estate advisory, flat finding, schedule property visits, and assist with landlord conversations.
                  </p>
                  <p>
                    <strong>No Spam or Third-Party Reselling:</strong> We do not sell, rent, or distribute your private contact details to unverified third-party brokers or external marketing agencies.
                  </p>
                  <p>
                    <strong>Contact:</strong> For privacy requests or queries, reach out to <a href="tel:08369132945" className="text-[#E09290] underline">083691 32945</a> or visit our office at Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai, Maharashtra 400053.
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
                  Real Estate Advisory Terms
                </h3>
                <div className="space-y-3 text-xs text-[#111111]/80 leading-relaxed">
                  <p>
                    <strong>Professional Advisory:</strong> Al-Barkat Estate Agents provides dedicated real estate agent services for residential flats, studio apartments, and house hunting across Andheri West and Mumbai's Western Suburbs.
                  </p>
                  <p>
                    <strong>Client Advocacy:</strong> Our team, led by Mr. Mohammed Saud, represents clients with utmost courtesy, attentive communication, and honest landlord negotiations.
                  </p>
                  <p>
                    <strong>Jurisdiction:</strong> All real estate advisory transactions and inquiries are governed under the jurisdiction of courts in Mumbai, Maharashtra.
                  </p>
                </div>
              </div>
            )}

            {activeLegalModal === 'rera' && (
              <div className="space-y-5 text-left font-sans">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#E09290] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Real Estate Agent Verification</span>
                </div>
                <h3 className="font-serif text-3xl text-[#111111]">
                  Agency Details
                </h3>
                <div className="space-y-3 text-xs text-[#111111]/80 leading-relaxed">
                  <div className="p-4 bg-[#F2EED8] rounded-xl border border-[#111111]/10 space-y-1">
                    <p className="font-mono text-xs text-[#111111]"><strong>Agency Name:</strong> Al-Barkat Estate Agents (अल-बरकत एस्टेट एजेंट्स)</p>
                    <p className="font-mono text-xs text-[#E09290] font-bold"><strong>Rating:</strong> 4.7 ★ (102 Google Reviews)</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Office Address:</strong> Apna Bazar Rd, Dhake Colony, Sahakar Nagar, Azad Nagar, Andheri West, Mumbai, Maharashtra 400053</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Plus Code:</strong> 4RHJ+6W Mumbai, Maharashtra</p>
                    <p className="font-mono text-xs text-[#111111]"><strong>Phone:</strong> 083691 32945</p>
                  </div>
                  <p>
                    Al-Barkat Estate Agents assists clients across Andheri West and Western Suburbs with:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Budget-friendly 1, 2, 3 BHK & studio apartment searches</li>
                    <li>Direct landlord coordination and courteous negotiation</li>
                    <li>Verified residential society options</li>
                    <li>Dedicated advisory from Mr. Mohammed Saud</li>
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
