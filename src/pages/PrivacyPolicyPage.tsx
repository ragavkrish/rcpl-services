import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LegalPolicyNav } from '../components/common/LegalPolicyNav';
import { Link } from '../components/common/Link';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-10 py-5 sm:py-8">
      {/* Header & Breadcrumbs */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

        <div className="-mx-4 sm:mx-0 bg-[#121B24] text-white border-y sm:border border-[#243342] px-4 py-6 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono text-[#60A5FA] uppercase tracking-widest font-semibold">
              Data Protection &amp; Confidentiality · Version 1.0
            </span>
            <h1 className="font-display text-[26px] sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
              Privacy Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              How RAGAV CONSULTANCY PRIVATE LIMITED (RCPL Services) collects, processes, and safeguards your contact and compliance records.
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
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
                1. Information We Collect
              </h2>
              <p>
                When you submit an enquiry through the RCPL Services website, you voluntarily provide basic contact information, including your full legal name, telephone / WhatsApp number, selected statutory service category, and any optional notes regarding your business requirement.
              </p>
              <p>
                This website does not require user account registration, passwords, or online credit card storage. If you subsequently engage RAGAV CONSULTANCY PRIVATE LIMITED for corporate filings (such as MCA incorporation, MEA Overseas RA Licensing, GST, or Trademark filings), our advisory desk will collect requisite KYC and business documents (e.g., PAN, Aadhaar, address proof, NOC, board resolutions) directly over agreed communication channels solely for statutory submission.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                2. How Your Information is Processed
              </h2>
              <p>
                The enquiry form on this website functions as a client-side drafting tool. When you click to open your consultation docket, your inputs are formatted into a URL-encoded brief and handed off directly to your personal WhatsApp application (or email client if selected).
              </p>
              <p>
                This website does not silently harvest or store your enquiry inputs in an external commercial marketing database. During formal engagement, client records are processed strictly for document vetting, legal charter drafting, statutory portal lodgement (MEA eMigrate, MCA V3, IP India, CBIC/GSTN, Income Tax, DGFT), and regulatory compliance communication under applicable Indian law, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                3. Confidentiality &amp; Statutory Disclosures
              </h2>
              <p>
                We never sell, rent, or trade your personal or corporate details to third-party marketers. Client documents shared during an engagement are disclosed only to authorized government registries, certifying authorities (e.g., Class-3 DSC providers), or qualified professionals (CA, CS, legal advisors) directly involved in executing your approved mandate, or where required by law.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                4. Cookies &amp; Browser Storage
              </h2>
              <p>
                We do not deploy invasive cross-site advertising cookies or behavioral tracking pixels. Lightweight session storage may be used for essential interface functionality. For complete details, please refer to our{' '}
                <Link to="/cookie-policy" className="text-[#152E4D] font-semibold underline">
                  Cookie Policy
                </Link>
                .
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                5. Third-Party Platforms &amp; Messaging
              </h2>
              <p>
                Our website facilitates direct discussion via WhatsApp (operated by Meta Platforms, Inc.). Once you initiate a chat, message transmission is governed by WhatsApp&apos;s End-to-End Encryption and independent privacy terms.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                6. Your Rights, Data Retention &amp; Grievance Contact
              </h2>
              <p>
                You may request access, correction, or deletion of personal contact records held by our advisory desk (subject to statutory record-keeping obligations under Indian corporate and tax laws). For any privacy concern or data request, please contact our office in Chennai:
              </p>
              <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-lg text-xs space-y-1">
                <p className="font-bold text-[#121B24]">RAGAV CONSULTANCY PRIVATE LIMITED (RCPL Services)</p>
                <p className="font-mono text-[11px] text-slate-600">CIN: U70200TN2026PTC195251</p>
                <p>
                  Email:{' '}
                  <a href="mailto:ragavconsultancy@gmail.com" className="text-[#152E4D] font-semibold underline">
                    ragavconsultancy@gmail.com
                  </a>{' '}
                  · Phone:{' '}
                  <a href="tel:+917812877363" className="text-[#152E4D] font-semibold underline">
                    +91 78128 77363
                  </a>
                </p>
                <p className="text-slate-500">Head Office: Chennai, Tamil Nadu, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
