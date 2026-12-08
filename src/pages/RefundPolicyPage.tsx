import React from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LegalPolicyNav } from '../components/common/LegalPolicyNav';
import { Link } from '../components/common/Link';

export const RefundPolicyPage: React.FC = () => {
  return (
    <div className="space-y-6 sm:space-y-10 py-5 sm:py-8">
      {/* Header & Breadcrumbs */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <Breadcrumbs items={[{ label: 'Refund & Cancellation Policy' }]} />

        <div className="-mx-4 sm:mx-0 bg-[#121B24] text-white border-y sm:border border-[#243342] px-4 py-6 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono text-[#60A5FA] uppercase tracking-widest font-semibold">
              Commercial Mandate &amp; Fee Policy · Version 1.0
            </span>
            <h1 className="font-display text-[26px] sm:text-3xl md:text-4xl font-bold text-white tracking-tight break-words">
              Refund &amp; Cancellation Policy
            </h1>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              Clear rules separating sovereign government fees from professional facilitation charges for service engagements.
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
                1. Overview &amp; Fee Structure Segregation
              </h2>
              <p>
                Exploratory WhatsApp enquiries submitted through this website carry zero upfront fee. Commercial engagement begins only after you review and approve an itemized written fee estimate separating:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-[#121B24]">Government &amp; Third-Party Statutory Charges:</strong> Official fees payable to sovereign registries (including MEA eMigrate fees, MCA incorporation &amp; stamp duties, Trade Marks Registry charges, GST/IEC/APEDA portal charges, notary/apostille fees, and Class-3 Digital Signature Certificate (DSC) issuing authority charges).
                </li>
                <li>
                  <strong className="text-[#121B24]">Professional Facilitation &amp; Advisory Fees:</strong> Fees charged by RAGAV CONSULTANCY PRIVATE LIMITED for eligibility evaluation, document vetting, legal/charter drafting (MOA/AOA, deeds, affidavits, Bank Guarantee formats), and electronic portal filing.
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                2. Non-Refundable Government &amp; Third-Party Charges
              </h2>
              <p>
                Any statutory government fees, state stamp duties, portal challans, DSC issuance fees, or third-party disbursements paid or committed to government authorities or certifying agencies on your behalf are <strong>strictly non-refundable</strong> once remitted or processed, irrespective of the outcome of the application.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                3. Stage-Based Cancellation &amp; Refund Eligibility (Professional Fees)
              </h2>
              <p>
                Because corporate facilitation involves dedicated professional time by Company Secretaries, Chartered Accountants, and compliance specialists, cancellation and refund eligibility for our professional fees depends on the execution stage reached:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-[#121B24]">Before Work Commences:</strong> If a cancellation request is received in writing within 48 hours of advance payment and before document vetting, name search, DSC generation, or charter drafting has started, the professional fee paid is eligible for a refund after deducting nominal payment gateway or administrative processing costs (up to 10%).
                </li>
                <li>
                  <strong className="text-[#121B24]">After Drafting, Vetting, or Search Begins:</strong> Once our professionals have commenced KYC review, prior-art trademark search, MOA/AOA drafting, MEA RA License readiness preparation, or form compilation, cancellation may only qualify for a partial pro-rata refund (or credit adjustment toward another service) reflecting unutilized work, strictly at the written assessment of RAGAV CONSULTANCY PRIVATE LIMITED.
                </li>
                <li>
                  <strong className="text-[#121B24]">After Government Portal Submission / Filing:</strong> Once an application, name reservation, license filing, or return has been lodged on any government portal (MEA eMigrate, MCA V3, IP India, GSTN, Income Tax, or DGFT), <strong>no refund of professional or statutory fees is permissible</strong>, as the facilitation mandate for submission has been performed.
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                4. Non-Eligibility Due to Sovereign Discretion or Client Delays
              </h2>
              <p>
                Refunds are not applicable in the following situations:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Rejection, objection, examination report, POE inspection remark, or delay issued by a sovereign regulatory authority (MEA, MCA/ROC, Trade Marks Registry, or Tax Officer).</li>
                <li>Failure or delay by the client in supplying authentic KYC records, landlord NOCs, Bank Guarantee instruments, OTP verifications, or signed resolutions within 30 calendar days of request.</li>
                <li>Change of business plan, partner dispute, or voluntary withdrawal after drafting or portal filing has commenced.</li>
                <li>Inaccurate, incomplete, or unverifiable information supplied by the applicant.</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                5. How to Request a Cancellation or Refund
              </h2>
              <p>
                To request a cancellation or fee review, email our advisory desk at{' '}
                <a href="mailto:ragavconsultancy@gmail.com" className="text-[#152E4D] font-semibold underline">
                  ragavconsultancy@gmail.com
                </a>{' '}
                with your full name, service mandate reference, payment receipt details, and reason for cancellation.
              </p>
              <p>
                Our accounts and compliance team will review the execution stage and respond within <strong>5 to 7 business days</strong>. Approved refunds are issued solely to the original bank account or payment method within <strong>7 to 14 business days</strong> of written approval. No cash refunds are issued.
              </p>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
                6. Governing Law &amp; Contact
              </h2>
              <p>
                This policy is governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Chennai, Tamil Nadu. For clarifications prior to engaging our services, please review our{' '}
                <Link to="/terms-and-conditions" className="text-[#152E4D] font-semibold underline">
                  Terms &amp; Conditions
                </Link>{' '}
                or contact us via our{' '}
                <Link to="/contact" className="text-[#152E4D] font-semibold underline">
                  Contact Desk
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
