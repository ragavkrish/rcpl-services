import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LegalPolicyNav } from '../components/common/LegalPolicyNav';
import { Link } from '../components/common/Link';

export const TermsOfServicePage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-10 py-5 sm:py-8">
      {/* Header & Breadcrumbs */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

        <div className="-mx-4 sm:mx-0 bg-[#121B24] text-white border-y sm:border border-[#243342] px-4 py-6 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono text-[#60A5FA] uppercase tracking-widest font-semibold">
              Official Terms &amp; Engagement Rules · Version 1.0
            </span>
            <h1 className="font-display text-[26px] sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              Governing access to this website and corporate compliance facilitation services provided by RAGAV CONSULTANCY PRIVATE LIMITED.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-3">
            <LegalPolicyNav />
          </div>

          <div className="lg:col-span-9 max-w-3xl space-y-6 sm:space-y-8 text-[13.5px] sm:text-sm text-[#3A4754] leading-relaxed bg-transparent sm:bg-white p-0 sm:p-10 border-none sm:border sm:border-[#CCD3DA] rounded-none sm:rounded-xl shadow-none sm:shadow-xs">
            <div className="pb-4 border-b border-slate-200/80 text-xs sm:text-sm text-[#121B24]">
              This website is owned by <strong>RAGAV CONSULTANCY PRIVATE LIMITED</strong> (<span className="font-mono">CIN: U70200TN2026PTC195251</span>), operating under the brand name RCPL Services.
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                1. Acceptance &amp; Nature of Services
              </h2>
              <p>
                By accessing this website or initiating a service consultation, you agree to be bound by these Terms &amp; Conditions. RCPL Services provides corporate document preparation, procedural facilitation, and electronic filing assistance across India for MEA Overseas Recruiting Agent (RA) Licensing, company formation, intellectual property filings, statutory registrations, taxation, and MCA secretarial governance.
              </p>
              <p className="font-semibold text-[#121B24]">
                RAGAV CONSULTANCY PRIVATE LIMITED (RCPL Services) is an independent private consultancy—not a government ministry, statutory registry, or judicial advocate chamber. Website content and exploratory consultations do not constitute formal legal representation, court advocacy, or statutory audit opinions.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                2. Service Catalogue, Mandates &amp; Fees
              </h2>
              <p>
                Service profiles described on this website outline standard statutory scopes and are subject to prevailing government rules and client-specific eligibility. A formal commercial engagement commences only upon written scope confirmation and receipt of agreed fees.
              </p>
              <p>
                Government fees, stamp duties, and third-party statutory charges are itemized separately from professional facilitation fees and billed at actuals. Cancellations and refunds are governed strictly by our{' '}
                <Link to="/refund-and-cancellation-policy" className="text-[#152E4D] font-semibold underline">
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                3. Absence of Sovereign Outcome Guarantees
              </h2>
              <p>
                The grant of MEA Recruiting Agent Licenses, company incorporation certificates, name approvals, trademark or patent grants, GST registrations, or regulatory clearances rests exclusively with sovereign government officers (including the Ministry of External Affairs, Ministry of Corporate Affairs, Trade Marks Registry, DGFT, and CBIC).
              </p>
              <p>
                RCPL Services does not guarantee approval outcomes, fixed government turnaround dates, or the absence of official examination queries or physical inspection remarks. Please also review our full{' '}
                <Link to="/disclaimer" className="text-[#152E4D] font-semibold underline">
                  Disclaimer
                </Link>
                .
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                4. Client Evidentiary Responsibilities
              </h2>
              <p>
                Clients are solely responsible for supplying authentic, complete, and legally valid identity documents, address proofs, owner NOCs, Bank Guarantee instruments, financial statements, and signed authorizations. Submitting forged, fabricated, or misleading records to government authorities constitutes a penal offence under applicable Indian law, and RAGAV CONSULTANCY PRIVATE LIMITED reserves the right to immediately terminate any mandate upon detecting discrepancies.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                5. Intellectual Property of Website Content
              </h2>
              <p>
                All original text, layout compositions, custom graphics, branding, and service documentation published on this portal are the intellectual property of RAGAV CONSULTANCY PRIVATE LIMITED. Unauthorized reproduction, scraping, or commercial redistribution without prior written consent is prohibited.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                6. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, RAGAV CONSULTANCY PRIVATE LIMITED shall not be liable for indirect, incidental, or consequential damages, statutory penalties arising from client delays or regulatory amendments, or government portal downtime beyond reasonable administrative control. Any aggregate liability arising out of a specific engagement shall not exceed the professional facilitation fee actually received for that specific service mandate.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                7. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These Terms &amp; Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to this website or services rendered by RAGAV CONSULTANCY PRIVATE LIMITED shall be subject to the exclusive jurisdiction of the competent courts in Chennai, Tamil Nadu, India.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
