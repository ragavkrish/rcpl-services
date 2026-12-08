import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LegalPolicyNav } from '../components/common/LegalPolicyNav';
import { Link } from '../components/common/Link';

export const DisclaimerPage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-10 py-5 sm:py-8">
      {/* Header & Breadcrumbs */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

        <div className="-mx-4 sm:mx-0 bg-[#121B24] text-white border-y sm:border border-[#243342] px-4 py-6 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono text-[#60A5FA] uppercase tracking-widest font-semibold">
              Statutory &amp; Regulatory Notice · Version 1.0
            </span>
            <h1 className="font-display text-[26px] sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
              Disclaimer
            </h1>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              Independent corporate consultancy disclosure, non-affiliation with government authorities, and informational scope.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer Content */}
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
                1. Non-Affiliation with Government Authorities
              </h2>
              <p className="font-semibold text-[#121B24]">
                RCPL Services (RAGAV CONSULTANCY PRIVATE LIMITED) is a private, independent corporate facilitation and documentation consultancy. We are NOT a government agency, ministry, regulatory portal, or official representative of any Central or State Government department.
              </p>
              <p>
                Specifically, we hold no official affiliation with the Ministry of External Affairs (MEA / eMigrate / Protector General of Emigrants), the Ministry of Corporate Affairs (MCA / ROC), the Office of the Controller General of Patents, Designs and Trade Marks (CGPDTM / IP India), the Central Board of Indirect Taxes and Customs (CBIC / GSTN), the Income Tax Department, the Directorate General of Foreign Trade (DGFT), or any state licensing board.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                2. Informational Content — Not Legal, Judicial, or Audit Advice
              </h2>
              <p>
                All service descriptions, checklists, FAQs, eligibility thresholds (such as MEA RA License net worth or Bank Guarantee references), and procedural notes published on this website are provided strictly for general informational purposes. They do not constitute formal legal opinions, judicial advocacy, statutory audit certification, or binding regulatory advice.
              </p>
              <p>
                Indian corporate, emigration, taxation, and intellectual property regulations undergo periodic notifications and amendments. While we endeavor to maintain accurate content, visitors should verify current statutory criteria during a formal consultation before making financial or legal commitments.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                3. No Guarantee of Sovereign Approvals or Timelines
              </h2>
              <p>
                The approval, rejection, query issuance, inspection scheduling, or turnaround time for any company incorporation, Overseas Recruiting Agent (RA) License, trademark, copyright, patent, GST registration, or statutory license rests exclusively with the respective sovereign government officer or registrar.
              </p>
              <p>
                RCPL Services provides procedural preparation, drafting, and electronic filing facilitation. We do not guarantee approval outcomes, fixed government processing dates, or the absence of official examination objections or resubmission notices.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                4. Government Fees vs. Professional Facilitation Fees
              </h2>
              <p>
                Statutory government fees, stamp duties, challans, and third-party disbursements are determined by sovereign schedules and are distinct from our professional consultancy fees. Where government authorities revise official fee schedules prior to lodgement, the prevailing statutory fee at the time of filing shall apply.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                5. External Links &amp; Third-Party Platforms
              </h2>
              <p>
                This website may reference or link to external platforms such as WhatsApp or official government portals for convenience. RAGAV CONSULTANCY PRIVATE LIMITED makes no warranties regarding the uptime, security, or policies of external websites or messaging applications.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                6. Related Policies
              </h2>
              <p>
                Please read this Disclaimer together with our{' '}
                <Link to="/terms-and-conditions" className="text-[#152E4D] font-semibold underline">
                  Terms &amp; Conditions
                </Link>
                ,{' '}
                <Link to="/privacy-policy" className="text-[#152E4D] font-semibold underline">
                  Privacy Policy
                </Link>
                , and{' '}
                <Link to="/refund-and-cancellation-policy" className="text-[#152E4D] font-semibold underline">
                  Refund &amp; Cancellation Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
