import React from 'react';
import { motion } from 'motion/react';
import { Link } from '../components/common/Link';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Accordion } from '../components/common/Accordion';
import { getServiceBySlug, getCategoryBySlug, getServiceBySlug as getRelatedService } from '../data/services';
import { useRouter } from '../context/RouterContext';
import { fadeInUp, viewportConfig } from '../utils/motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCheck2,
  Info,
  MessageSquare,
} from 'lucide-react';

interface ServiceDetailPageProps {
  categorySlug: string;
  serviceSlug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  categorySlug,
  serviceSlug,
}) => {
  const { openEnquiryModal } = useRouter();
  const service = getServiceBySlug(serviceSlug);
  const category = getCategoryBySlug(categorySlug);

  const getAuthorityName = (slug: string, svcSlug: string): string => {
    if (svcSlug === 'rera-license') {
      return 'State RERA Authority (TNRERA & Pan-India RERA)';
    }
    switch (slug) {
      case 'ra-license':
        return 'Ministry of External Affairs (MEA · eMigrate)';
      case 'business-formation':
      case 'secretarial':
      case 'company-conversions':
        return 'Ministry of Corporate Affairs (MCA V3 · ROC)';
      case 'intellectual-property':
        return 'CGPDTM · Trade Marks & IP Registry';
      case 'taxation':
        return 'CBIC (GSTN) & Income Tax Department';
      case 'registrations':
        return 'Central & State Licensing Portals';
      default:
        return 'Central Statutory Portal';
    }
  };

  if (!service || !category) {
    return (
      <div className="max-w-[1320px] mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#121B24]">Practice Profile Not Found</h1>
        <p className="text-sm text-[#556371]">
          The requested service could not be located in our directory.
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            to={`/services/${categorySlug}`}
            className="px-6 py-2.5 bg-[#152E4D] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors"
          >
            Back to Domain
          </Link>
          <Link
            to="/"
            className="px-6 py-2.5 border border-slate-300 text-[#121B24] text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-slate-50 transition-colors"
          >
            Overview
          </Link>
        </div>
      </div>
    );
  }

  const relatedServices = service.relatedServiceSlugs
    .map((slug) => getRelatedService(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <article className="space-y-8 sm:space-y-12 lg:space-y-16 py-5 sm:py-8 pb-24 md:pb-8">
      {/* 1. BREADCRUMBS & 2. HERO HEADER */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6"
      >
        <Breadcrumbs
          items={[
            { label: 'Statutory Practices', to: '/#services-tabs-section' },
            { label: category.title, to: `/services/${category.slug}` },
            { label: service.title },
          ]}
        />

        <div
          className={`-mx-4 sm:mx-0 text-white border-y sm:border px-4 py-7 sm:p-8 lg:p-12 rounded-none sm:rounded-2xl relative shadow-none sm:shadow-xl ${
            category.slug === 'ra-license'
              ? 'bg-[#121B24] border-[#D99A32]/40 sm:ring-1 sm:ring-[#D99A32]/20'
              : 'bg-[#121B24] border-slate-800'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-8 space-y-3.5 sm:space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest font-semibold ${
                    category.slug === 'ra-license' ? 'text-[#D99A32]' : 'text-[#60A5FA]'
                  }`}
                >
                  {category.title} · Practice Profile
                </span>
                {category.slug === 'ra-license' && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[#D99A32]/20 text-[#D99A32] border border-[#D99A32]/40">
                    MEA Sovereign Mandate
                  </span>
                )}
              </div>

              <h1 className="font-display text-[24px] sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
                {service.title}
              </h1>

              <p className="text-sm sm:text-[17px] text-[#CCD3DA] leading-relaxed max-w-2xl font-normal">
                {service.summary}
              </p>

              {/* 3-Column Statutory Metadata Strip */}
              <div className="pt-4 mt-1 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-xs">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Governing Authority
                  </span>
                  <span
                    className={`font-semibold mt-0.5 block ${
                      category.slug === 'ra-license' ? 'text-[#D99A32]' : 'text-white'
                    }`}
                  >
                    {getAuthorityName(category.slug, service.slug)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Lodgement Mode
                  </span>
                  <span className="font-semibold text-white mt-0.5 block">
                    100% Electronic · Pan-India
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                    Fee Transparency
                  </span>
                  <span
                    className={`font-semibold mt-0.5 block ${
                      category.slug === 'ra-license' ? 'text-[#D99A32]' : 'text-[#60A5FA]'
                    }`}
                  >
                    Itemized Govt + Advisory
                  </span>
                </div>
              </div>
            </div>

            {/* Advisory Intake Action Box */}
            <div
              className={`lg:col-span-4 bg-[#1B2937] p-4 sm:p-6 space-y-3 sm:space-y-4 rounded-xl shadow-md border ${
                category.slug === 'ra-license' ? 'border-[#D99A32]/40' : 'border-[#2D4055]'
              }`}
            >
              <div
                className={`flex items-center justify-between text-[11px] sm:text-xs font-mono ${
                  category.slug === 'ra-license' ? 'text-[#D99A32]' : 'text-[#60A5FA]'
                }`}
              >
                <span>Chennai Advisory Desk</span>
                <span>WhatsApp Intake</span>
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  Consult on {service.title}
                </h2>
                <p className="text-xs text-[#CCD3DA] leading-relaxed">
                  Connect with our corporate team to review requisite documentation checklists, registrar fee schedules, and turnaround expectations.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openEnquiryModal(service.title)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] bg-white hover:bg-slate-100 text-[#121B24] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer rounded-lg shadow-md whitespace-nowrap active:scale-[0.99]"
              >
                <MessageSquare className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span className="truncate">Open WhatsApp Discussion</span>
              </button>

              <div className="pt-2 border-t border-[#2D4055] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#A5B4C4]">
                <span>Direct partner review</span>
                <span>Zero upfront fee</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3. SERVICE OVERVIEW & CANDIDATE PROFILES */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Service Overview */}
          <div className="lg:col-span-7 space-y-3 sm:space-y-4">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Statutory Scope
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#121B24]">
              Service Overview &amp; Context
            </h2>
            <div className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed space-y-4">
              <p>{service.overview}</p>
            </div>

            <div className="mt-4 sm:mt-6 p-3.5 sm:p-4 bg-slate-50 border-l-2 sm:border border-[#1D4ED8] sm:border-slate-200 rounded-none sm:rounded-xl flex items-start gap-3">
              <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong className="text-[#121B24]">Procedural Notice:</strong> Registration criteria and timelines vary by jurisdiction and workload at respective government authorities. Review our{' '}
                <Link to="/disclaimer" className="text-[#152E4D] hover:text-[#1D4ED8] underline underline-offset-2 font-medium">
                  Disclaimer
                </Link>{' '}
                and{' '}
                <Link to="/refund-and-cancellation-policy" className="text-[#152E4D] hover:text-[#1D4ED8] underline underline-offset-2 font-medium">
                  Refund &amp; Cancellation Policy
                </Link>{' '}
                for statutory fee segregation and engagement terms.
              </p>
            </div>
          </div>

          {/* Who Typically Needs This (Open editorial block on mobile, card on md+) */}
          <div className="lg:col-span-5 pt-4 md:pt-6 lg:p-7 border-t md:border border-slate-200 bg-transparent md:bg-white rounded-none md:rounded-xl md:shadow-xs space-y-3 sm:space-y-4">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Applicable Contexts
            </span>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#121B24]">
              Who Typically Explores This Practice
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Common enterprise requirements across commercial domains:
            </p>
            <ul className="space-y-2 pt-1">
              {service.whoNeedsThis.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>

      {/* 4. PROCEDURAL SEQUENCE ("What Happens Next") */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="bg-slate-50/80 border-y border-slate-200 py-8 sm:py-14"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
          <div className="max-w-xl space-y-1">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Filing Progression
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#121B24]">
              What Happens Next
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              A verified sequence of initial consultation and subsequent electronic filing stages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-6 divide-y divide-slate-200/80 md:divide-y-0 border-t border-slate-200/80 md:border-t-0">
            {service.whatHappensNext.map((step) => (
              <div
                key={step.step}
                className="py-4 md:p-6 bg-transparent md:bg-white border-none md:border md:border-slate-200 rounded-none md:rounded-xl shadow-none md:shadow-xs flex md:block items-start gap-3.5 md:space-y-2.5"
              >
                <div className="font-mono font-bold text-base md:text-xs text-[#1D4ED8] flex items-center justify-between shrink-0 pt-0.5 md:pt-0 tabular-nums">
                  <span className="hidden md:inline">Stage {step.step}</span>
                  <span>0{step.step}</span>
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#121B24] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 md:text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. DOCUMENT GUIDANCE */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="p-0 sm:p-8 bg-transparent sm:bg-white border-none sm:border sm:border-slate-200 rounded-none sm:rounded-xl shadow-none sm:shadow-xs space-y-2.5 sm:space-y-3">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
            <FileCheck2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span>Evidentiary Prerequisites &amp; Checklist</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#121B24]">
            Confirming Your Documentation Docket
          </h2>
          <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
            {service.documentGuidance}
          </p>
          <div className="pt-2 text-[11px] text-slate-400 border-t border-slate-100 leading-relaxed">
            * Note: Government departments and registrars periodically revise required formats (e.g., Aadhaar OTP, digital signatures, utility bill recency). Please confirm exact requirements during your WhatsApp enquiry before submitting sensitive records.
          </div>
        </div>
      </motion.section>

      {/* 6. WHAT TO HAVE READY BEFORE ENQUIRING */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="-mx-4 sm:mx-0 bg-slate-50/80 border-y sm:border border-slate-200/80 rounded-none sm:rounded-2xl px-4 py-6 sm:p-8 space-y-4 sm:space-y-6">
          <div className="space-y-1">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Readiness Checklist
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#121B24]">
              What to Have Ready Before Consultation
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Having these baseline details in mind accelerates your preliminary advisory review:
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            <div className="p-3.5 sm:p-4 bg-white border border-slate-200/80 rounded-xl shadow-2xs space-y-1">
              <span className="text-[11px] sm:text-xs font-mono font-bold text-[#1D4ED8] block">01. Identity &amp; KYC</span>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                PAN &amp; Aadhaar copies of directors, partners, or applicants.
              </p>
            </div>
            <div className="p-3.5 sm:p-4 bg-white border border-slate-200/80 rounded-xl shadow-2xs space-y-1">
              <span className="text-[11px] sm:text-xs font-mono font-bold text-[#1D4ED8] block">02. Address Proof</span>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                Recent utility bill (&lt;60 days) plus owner NOC for office.
              </p>
            </div>
            <div className="p-3.5 sm:p-4 bg-white border border-slate-200/80 rounded-xl shadow-2xs space-y-1">
              <span className="text-[11px] sm:text-xs font-mono font-bold text-[#1D4ED8] block">03. Purpose Details</span>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                Proposed entity names, brand mark, or commercial objects.
              </p>
            </div>
            <div className="p-3.5 sm:p-4 bg-white border border-slate-200/80 rounded-xl shadow-2xs space-y-1">
              <span className="text-[11px] sm:text-xs font-mono font-bold text-[#1D4ED8] block">04. Digital DSC</span>
              <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                Existing Class-3 DSC status (can be arranged if needed).
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 7. RELEVANT FAQS */}
      {service.faqs && service.faqs.length > 0 && (
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-xl pb-3 sm:pb-4 border-b border-slate-200 mb-3 sm:mb-4 space-y-1">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Clarifications
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#121B24]">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion items={service.faqs} theme="light" />
        </motion.section>
      )}

      {/* 8. RELATED SERVICES */}
      {relatedServices.length > 0 && (
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="pb-3 border-b border-slate-200">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#1D4ED8] font-semibold">
              Related Scopes
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#121B24] mt-0.5">
              Associated Regulatory Practices
            </h2>
          </div>
          <div className="divide-y divide-slate-200/80 sm:divide-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 sm:gap-6 pt-1 sm:pt-4">
            {relatedServices.map((rel) => (
              <div
                key={rel.id}
                className="py-4 sm:p-5 bg-transparent sm:bg-white border-none sm:border sm:border-slate-200/80 sm:hover:border-[#152E4D] rounded-none sm:rounded-xl sm:hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div className="space-y-1 sm:space-y-1.5">
                  <span className="text-[10.5px] sm:text-[11px] font-mono text-[#1D4ED8] font-semibold">
                    {rel.categoryTitle}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#121B24] group-hover:text-[#152E4D] transition-colors">
                    <Link to={`/services/${rel.categorySlug}/${rel.slug}`}>
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {rel.summary}
                  </p>
                </div>
                <div className="pt-2.5 sm:pt-3 mt-2 sm:mt-3 sm:border-t sm:border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/services/${rel.categorySlug}/${rel.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#152E4D] hover:underline"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      )}

      {/* 9. CLOSING DIRECT ADVISORY LINE */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="max-w-[1320px] mx-auto px-0 sm:px-6 lg:px-8 pb-4 sm:pb-12"
      >
        <div className="bg-[#121B24] text-white px-4 py-7 sm:p-10 border-y sm:border border-slate-800 rounded-none sm:rounded-2xl shadow-none sm:shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-widest text-[#60A5FA] font-semibold">
              Statutory Consultation
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-white leading-snug">
              Ready to evaluate {service.title}?
            </h2>
            <p className="text-xs sm:text-sm text-[#A5B4C4] leading-relaxed">
              Open WhatsApp with your prefilled parameters to discuss checklists, statutory fee breakdowns, and procedural timelines directly with our senior corporate desk.
            </p>
          </div>

          <div className="w-full sm:w-auto shrink-0">
            <button
              type="button"
              onClick={() => openEnquiryModal(service.title)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[46px] bg-white hover:bg-slate-100 text-[#121B24] font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer shadow-md whitespace-nowrap active:scale-[0.99]"
            >
              <MessageSquare className="w-4 h-4 text-[#0F766E] shrink-0" />
              <span>Discuss on WhatsApp</span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* 10. MOBILE STICKY ENQUIRY BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121B24]/95 backdrop-blur-md border-t border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3 text-white shadow-2xl">
        <div className="flex-1 min-w-0">
          <div className="text-[9.5px] font-mono uppercase tracking-wider text-[#60A5FA]">
            Selected Practice
          </div>
          <div className="text-xs font-bold text-white truncate">
            {service.title}
          </div>
        </div>
        <button
          type="button"
          onClick={() => openEnquiryModal(service.title)}
          className="shrink-0 min-h-[44px] px-4 py-2 bg-white hover:bg-slate-100 text-[#121B24] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer rounded-lg whitespace-nowrap active:scale-95"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
          <span>Enquire</span>
        </button>
      </div>
    </article>
  );
};
