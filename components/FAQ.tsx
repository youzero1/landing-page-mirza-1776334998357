'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Is there a free plan available?',
    a: 'Yes! Our Starter plan is completely free, forever. It includes up to 3 team members, 5 projects, and 10GB of storage — more than enough to get started and evaluate whether Nexus is right for your team.',
  },
  {
    q: 'Can I change my plan at any time?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel your plan at any time from your account settings. If you upgrade, you\'ll only be charged the prorated difference. If you downgrade, the change takes effect at the end of your current billing period.',
  },
  {
    q: 'How does the 14-day free trial work?',
    a: 'When you sign up for any paid plan, you get a 14-day free trial with full access to all features. No credit card is required to start. At the end of the trial, you can choose to subscribe or your account will automatically revert to the free Starter plan.',
  },
  {
    q: 'Is my data secure with Nexus?',
    a: 'Security is our top priority. Nexus is SOC 2 Type II certified, and all data is encrypted in transit (TLS 1.3) and at rest (AES-256). We support SSO, SAML, two-factor authentication, and granular role-based access controls on our Enterprise plan.',
  },
  {
    q: 'What integrations do you support?',
    a: 'Nexus natively integrates with 500+ tools including GitHub, GitLab, Jira, Slack, Figma, Notion, Salesforce, HubSpot, and many more. We also offer a powerful REST API and webhooks for custom integrations.',
  },
  {
    q: 'Do you offer discounts for startups or non-profits?',
    a: 'Yes! We offer a 50% discount for qualifying startups (less than 2 years old, under $1M in funding) and a 60% discount for registered non-profit organizations. Contact our sales team to apply.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Frequently asked
            <span className="text-primary-600"> questions</span>
          </h2>
          <p className="text-lg text-gray-500">
            Can't find the answer you're looking for? <a href="#" className="text-primary-600 font-semibold hover:underline">Chat with our team</a>.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-100 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-semibold text-gray-900">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-primary-500 flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
