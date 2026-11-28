"use client";

import { useEffect, useState } from "react";
import { X, Award, ShieldCheck } from "lucide-react";
import { fetchCertifications, type Certification } from "@/lib/api";

interface Certificate {
  id: string;
  name: string;
  authority: string;
  certNumber: string;
  scope: string;
  validUntil: string;
  details: string;
}

const ICON_MAP: Record<string, typeof Award> = {
  iso22000: Award,
  haccp: ShieldCheck,
  spicesboard: Award,
  apeda: Award,
  fda: Award,
  halal: Award,
  kosher: Award,
};

export default function Certifications() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchCertifications().then((data) => {
      if (!cancelled) {
        setCertificates(
          data.map((c) => ({
            id: c.certId,
            name: c.name,
            authority: c.authority,
            certNumber: c.certNumber,
            scope: c.scope,
            validUntil: c.validUntil,
            details: c.details,
          }))
        );
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeCert]);

  const renderCards = () =>
    certificates.map((cert) => {
      const Icon = ICON_MAP[cert.id] || Award;
      return (
        <button
          key={cert.id}
          onClick={() => setActiveCert(cert)}
          className="flex-shrink-0 w-72 bg-white dark:bg-brand-earth/95 p-6 rounded-2xl border border-brand-sand/70 dark:border-brand-sand/10 hover:border-brand-accent hover:shadow-md hover:scale-[1.01] transition-all text-left flex flex-col justify-between cursor-pointer space-y-4"
        >
          <div className="space-y-2">
            <div className="bg-brand-green/10 text-brand-accent p-2 rounded-xl w-fit">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-lg text-brand-earth dark:text-white whitespace-normal leading-tight">
              {cert.name}
            </h3>
            <p className="text-xs text-brand-gold font-semibold tracking-wide uppercase">
              {cert.authority.length > 35 ? `${cert.authority.substring(0, 35)}...` : cert.authority}
            </p>
          </div>
          <div className="text-xs text-brand-accent font-bold flex items-center">
            Click to View Certificate
          </div>
        </button>
      );
    });

  if (loading) {
    return (
      <section className="py-20 bg-brand-sand/15 dark:bg-brand-earth/20 overflow-hidden border-t border-b border-brand-sand dark:border-brand-sand/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 py-20">
            <span className="text-brand-gold text-xs font-bold uppercase tracking-widest block">
              Quality Credentials
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-brand-earth dark:text-white">
              Global Certifications & Accreditations
            </h2>
            <p className="text-foreground/75 dark:text-brand-sand/75 max-w-xl mx-auto text-sm">
              Loading certifications...
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-brand-sand/15 dark:bg-brand-earth/20 overflow-hidden border-t border-b border-brand-sand dark:border-brand-sand/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest block">
            Quality Credentials
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-brand-earth dark:text-white">
            Global Certifications & Accreditations
          </h2>
          <p className="text-foreground/75 dark:text-brand-sand/75 max-w-xl mx-auto text-sm">
            Our processing systems are certified by leading global agencies, confirming compliance with hygiene, quality, and export trade regulations. Click any card to preview.
          </p>
        </div>

      </div>

      {/* Marquee Wrapper (full-bleed, seamless loop) */}
      <div className="relative w-full overflow-hidden py-4 mt-12 marquee-group">
        <div className="flex w-max">
          <div className="flex space-x-6 pr-6 marquee-track animate-marquee">{renderCards()}</div>
          <div className="flex space-x-6 pr-6 marquee-track animate-marquee" aria-hidden="true">{renderCards()}</div>
        </div>
      </div>

      {/* Certificate Modal Overlay */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 transition-opacity"
          onClick={() => setActiveCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-brand-sand rounded-3xl border-4 border-double border-brand-gold/60 p-6 sm:p-12 shadow-2xl text-center space-y-6 sm:space-y-8 flex flex-col justify-between items-center text-brand-earth max-h-[90vh] overflow-y-auto"
          >
            
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveCert(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-brand-earth/10 text-brand-earth transition-colors"
              aria-label="Close Modal"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Certificate Header Decoration */}
            <div className="space-y-2 flex flex-col items-center">
              <div className="bg-brand-green p-4 rounded-full text-brand-gold shadow-md">
                <ShieldCheck className="h-10 w-10 animate-pulse" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                Certificate of Compliance
              </span>
            </div>

            {/* Certificate Document Content */}
            <div className="space-y-6 max-w-lg w-full border-t border-b border-brand-gold/20 py-6">
              <div>
                <span className="text-xs text-brand-earth/60 uppercase tracking-wider block">Standard</span>
                <h3 id="cert-modal-title" className="text-2xl font-extrabold tracking-tight text-brand-green">
                  {activeCert.name}
                </h3>
              </div>

              <div>
                <span className="text-xs text-brand-earth/60 uppercase tracking-wider block">Issued To</span>
                <span className="text-xl font-extrabold tracking-tight text-brand-earth">
                  DIYAN EXPORTS
                </span>
                <p className="text-xs text-brand-earth/70 mt-1">
                  Mehsana Office, Gujarat, India.
                </p>
              </div>

              <div>
                <span className="text-xs text-brand-earth/60 uppercase tracking-wider block">Scope of Certification</span>
                <p className="text-sm text-brand-earth/90 leading-relaxed font-medium mt-1">
                  {activeCert.scope}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left bg-brand-sand/35 p-4 rounded-xl border border-brand-gold/10">
                <div>
                  <span className="text-[10px] text-brand-earth/60 uppercase tracking-wider block">Cert Number</span>
                  <span className="text-xs font-bold text-brand-earth">{activeCert.certNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] text-brand-earth/60 uppercase tracking-wider block">Valid Until</span>
                  <span className="text-xs font-bold text-brand-earth">{activeCert.validUntil}</span>
                </div>
              </div>
            </div>

            {/* Certificate Footer Signature Seal */}
            <div className="flex justify-between items-center w-full max-w-md pt-4">
              <div className="text-left space-y-1">
                <div className="font-serif italic text-sm text-brand-earth/70">Diyan Quality Board</div>
                <div className="h-0.5 w-24 bg-brand-earth/30" />
                <div className="text-[10px] uppercase text-brand-earth/60 tracking-wider">Authorized Signature</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="border border-dashed border-brand-gold p-1 rounded-full">
                  <div className="bg-brand-gold/10 text-brand-gold rounded-full h-12 w-12 flex items-center justify-center text-xs font-extrabold uppercase border border-brand-gold/20">
                    SEAL
                  </div>
                </div>
                <span className="text-[8px] uppercase tracking-widest text-brand-gold mt-1">Verified Authenticity</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
