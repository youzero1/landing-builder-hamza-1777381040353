const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Perfect for side projects and exploration.',
    features: ['Up to 3 projects', '1 GB storage', 'Community support', 'Basic analytics'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For growing teams that need more power.',
    features: ['Unlimited projects', '50 GB storage', 'Priority support', 'Advanced analytics', 'Custom domains', 'Team collaboration'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'For organisations with advanced needs.',
    features: ['Everything in Pro', '500 GB storage', 'Dedicated support', 'SSO & SAML', 'Custom integrations', 'SLA guarantee'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">Pricing</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">Simple, transparent pricing</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            No hidden fees. Upgrade, downgrade, or cancel at any time.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 flex flex-col ${
                tier.highlighted
                  ? 'bg-indigo-600 text-white shadow-xl ring-2 ring-indigo-600 scale-[1.02]'
                  : 'bg-white border border-gray-200'
              }`}
            >
              <h3 className={`text-lg font-semibold ${tier.highlighted ? 'text-indigo-100' : 'text-gray-900'}`}>
                {tier.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className={`text-4xl font-extrabold ${tier.highlighted ? 'text-white' : 'text-gray-900'}`}>
                  {tier.price}
                </span>
                <span className={`text-sm ${tier.highlighted ? 'text-indigo-200' : 'text-gray-500'}`}>
                  {tier.period}
                </span>
              </div>
              <p className={`mt-2 text-sm ${tier.highlighted ? 'text-indigo-200' : 'text-gray-500'}`}>
                {tier.description}
              </p>
              <ul className="mt-6 space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tier.highlighted ? 'text-indigo-200' : 'text-indigo-600'}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={tier.highlighted ? 'text-indigo-50' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`mt-8 block text-center rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-white text-indigo-600 hover:bg-indigo-50'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
