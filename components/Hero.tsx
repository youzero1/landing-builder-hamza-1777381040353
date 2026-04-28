export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block mb-4 rounded-full bg-indigo-100 px-4 py-1.5 text-xs font-semibold text-indigo-700 uppercase tracking-wide">
          Now in Public Beta
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Build beautiful products<br className="hidden sm:block" />
          <span className="text-indigo-600"> faster than ever</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-500">
          Launchpad gives your team the tools to ship polished apps in record time.
          Focus on what matters — we handle the rest.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg bg-indigo-600 px-8 py-3 text-base font-semibold text-white shadow-lg hover:bg-indigo-700 transition-colors"
          >
            Start for Free
          </a>
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-8 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
