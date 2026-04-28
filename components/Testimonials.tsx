const testimonials = [
  {
    quote: 'Launchpad cut our development time in half. The DX is incredible — I wish we had switched sooner.',
    name: 'Sarah Chen',
    role: 'CTO, Flowbase',
  },
  {
    quote: 'The best tool we have adopted this year. Setup was instant and the integrations just work.',
    name: 'Marcus Rivera',
    role: 'Lead Engineer, NovaTech',
  },
  {
    quote: 'We went from idea to production in under a week. Launchpad is a game changer for small teams.',
    name: 'Emily Park',
    role: 'Founder, Pixelcraft',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">Testimonials</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">Loved by builders</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Hear from the teams that ship with Launchpad every day.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-gray-200 p-8 flex flex-col">
              <svg className="w-8 h-8 text-indigo-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>
              <p className="text-gray-600 leading-relaxed flex-1">{t.quote}</p>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <p className="font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
