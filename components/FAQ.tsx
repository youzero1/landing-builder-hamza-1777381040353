'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Is there a free plan?',
    answer: 'Yes! Our Starter plan is completely free and includes up to 3 projects with 1 GB of storage. No credit card required.',
  },
  {
    question: 'Can I upgrade or downgrade at any time?',
    answer: 'Absolutely. You can switch between plans whenever you like. Changes take effect immediately and billing is prorated.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee on all paid plans. If you are not satisfied, contact support for a full refund.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter users get community support. Pro and Enterprise users receive priority support with guaranteed response times via chat, email, and phone.',
  },
  {
    question: 'Can I use Launchpad with my existing tools?',
    answer: 'Yes. We support 100+ integrations out of the box including Slack, GitHub, Jira, and more. Custom integrations are available on the Enterprise plan.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section id="faq" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">FAQ</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">Frequently asked questions</h2>
          <p className="mt-4 text-lg text-gray-500">
            Can&apos;t find what you&apos;re looking for? Reach out to our support team.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl border border-gray-200 bg-white">
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-500 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
