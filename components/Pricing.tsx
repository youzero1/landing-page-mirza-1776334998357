'use client';

import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Perfect for individuals and small projects just getting started.',
    features: [
      'Up to 3 team members',
      '5 active projects',
      '10GB storage',
      'Basic analytics',
      'Community support',
    ],
    notIncluded: ['Workflow automation', 'SSO & advanced security', 'Priority support'],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: 'For growing teams that need more power, automation, and collaboration.',
    features: [
      'Up to 25 team members',
      'Unlimited projects',
      '100GB storage',
      'Advanced analytics',
      'Workflow automation',
      'Priority support',
      'Custom integrations',
    ],
    notIncluded: ['SSO & advanced security'],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 149,
    yearlyPrice: 119,
    description: 'For large organizations with advanced security, compliance, and control needs.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      '1TB storage',
      'Custom analytics & reports',
      'Advanced workflow automation',
      'SSO & advanced security',
      'Dedicated account manager',
      'SLA guarantee',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">Pricing</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Simple, transparent
            <span className="text-primary-600"> pricing</span>
          </h2>
          <p className="text-lg text-gray-500 mb-8">
            No hidden fees. No surprises. Choose the plan that fits your team.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                !annual ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 ${
                annual ? 'bg-primary-600 text-white shadow' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Annual
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                annual ? 'bg-white/20 text-white' : 'bg-green-100 text-green-600'
              }`}>
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl flex flex-col ${
                plan.highlighted
                  ? 'bg-primary-600 text-white shadow-2xl shadow-primary-200 scale-105'
                  : 'bg-white border border-gray-100 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8 flex flex-col flex-1">
                <h3 className={`text-lg font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? 'text-primary-100' : 'text-gray-500'}`}>{plan.description}</p>

                <div className="mb-8">
                  <span className={`text-5xl font-black ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    ${annual ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  {(annual ? plan.yearlyPrice : plan.monthlyPrice) > 0 && (
                    <span className={`text-sm ml-1 ${plan.highlighted ? 'text-primary-100' : 'text-gray-400'}`}>/mo</span>
                  )}
                  {annual && plan.monthlyPrice > 0 && (
                    <p className={`text-xs mt-1 ${plan.highlighted ? 'text-primary-200' : 'text-gray-400'}`}>
                      Billed annually (${plan.yearlyPrice * 12}/yr)
                    </p>
                  )}
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-primary-200' : 'text-primary-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.highlighted ? 'text-primary-50' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <svg className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? 'text-primary-400' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className={plan.highlighted ? 'text-primary-300' : 'text-gray-400'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#"
                  className={`block w-full text-center py-3 rounded-xl text-sm font-bold transition-colors ${
                    plan.highlighted
                      ? 'bg-white text-primary-600 hover:bg-primary-50'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
