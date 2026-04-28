export default function CTA() {
  return (
    <section id="cta" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl bg-indigo-600 px-8 py-16 sm:px-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to launch?</h2>
          <p className="mt-4 text-lg text-indigo-200 max-w-xl mx-auto">
            Join thousands of teams already building with Launchpad. Start your free account today — no credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-indigo-600 shadow hover:bg-indigo-50 transition-colors"
            >
              Start for Free
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-indigo-400 px-8 py-3 text-base font-semibold text-white hover:bg-indigo-700 transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
