import React from 'react';
import { Link } from './Link';
import { useRouter } from '../../context/RouterContext';

const LEGAL_POLICIES = [
  { label: 'Privacy Policy', to: '/privacy-policy', routeName: 'privacy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions', routeName: 'terms' },
  { label: 'Cookie Policy', to: '/cookie-policy', routeName: 'cookie' },
  { label: 'Disclaimer', to: '/disclaimer', routeName: 'disclaimer' },
  { label: 'Refund & Cancellation Policy', to: '/refund-and-cancellation-policy', routeName: 'refund' },
] as const;

export const LegalPolicyNav: React.FC = () => {
  const { route } = useRouter();

  return (
    <aside aria-label="Legal & Compliance Policies" className="lg:sticky lg:top-24 space-y-3">
      <div className="text-[10.5px] font-mono uppercase tracking-widest text-[#6C7A89] font-semibold">
        Legal &amp; Governance Index
      </div>
      <nav className="flex flex-nowrap lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-none">
        {LEGAL_POLICIES.map((item) => {
          const isActive = route.name === item.routeName;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3.5 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 flex items-center justify-between border ${
                isActive
                  ? 'bg-[#152E4D] text-white border-[#152E4D] shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-200/80 hover:border-[#152E4D]/50 hover:text-[#152E4D]'
              }`}
            >
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
