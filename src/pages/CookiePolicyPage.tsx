import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LegalPolicyNav } from '../components/common/LegalPolicyNav';
import { Link } from '../components/common/Link';

export const CookiePolicyPage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-10 py-5 sm:py-8">
      {/* Header & Breadcrumbs */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Cookie Policy' }]} />

        <div className="-mx-4 sm:mx-0 bg-[#121B24] text-white border-y sm:border border-[#243342] px-4 py-6 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono text-[#60A5FA] uppercase tracking-widest font-semibold">
              Browser Storage &amp; Telemetry · Version 1.0
            </span>
            <h1 className="font-display text-[26px] sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
              Cookie Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              How RCPL Services handles browser cookies, session storage, and third-party redirections.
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
                1. What Are Cookies &amp; Browser Storage?
              </h2>
              <p>
                Cookies are small text files placed on your computer, tablet, or smartphone by websites you visit. Modern web applications may also use lightweight local or session storage in your browser to remember interface states and improve page responsiveness.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                2. Strictly Necessary &amp; Functional Storage We Use
              </h2>
              <p>
                RCPL Services is designed with a privacy-first architecture. We limit browser storage strictly to essential operational functions required to render the website cleanly:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-[#121B24]">Session UI State:</strong> Temporary browser session flags used so introductory visual transitions (such as the welcome curtain) do not replay repeatedly during the same browsing session.
                </li>
                <li>
                  <strong className="text-[#121B24]">Navigation &amp; Accessibility Preferences:</strong> Ephemeral client-side states for menus, service filters, and consultation modal inputs while you navigate between practice pages.
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                3. No Invasive Advertising or Cross-Site Trackers
              </h2>
              <p>
                This website does <strong>not</strong> deploy third-party programmatic advertising cookies, cross-site retargeting pixels, or behavioral profiling scripts to sell or broker visitor browsing histories.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                4. Third-Party Services &amp; External Links
              </h2>
              <p>
                When you choose to initiate a consultation via WhatsApp or open external links (such as email clients or official statutory portals like MCA, MEA eMigrate, GSTN, or IP India), those external services operate under their own independent cookie and privacy policies. RAGAV CONSULTANCY PRIVATE LIMITED does not control cookies set by third-party websites or applications after you leave this portal.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                5. Managing or Clearing Cookies in Your Browser
              </h2>
              <p>
                You can review, restrict, or delete cookies and site storage at any time through your browser settings (Chrome, Safari, Firefox, Edge, or mobile browser controls). Disabling session storage will not prevent you from reading service profiles or contacting our advisory desk, though introductory animations may play again on reload.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                6. Updates &amp; Contact
              </h2>
              <p>
                If we introduce analytics or additional functional tools in the future, this Cookie Policy will be updated accordingly. For questions regarding privacy or data handling, please review our{' '}
                <Link to="/privacy-policy" className="text-[#152E4D] font-semibold underline">
                  Privacy Policy
                </Link>{' '}
                or write to{' '}
                <a href="mailto:ragavconsultancy@gmail.com" className="text-[#152E4D] font-semibold underline">
                  ragavconsultancy@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
