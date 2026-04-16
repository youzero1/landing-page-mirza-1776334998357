export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-600 to-primary-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Join 10,000+ teams already using Nexus
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
          Ready to build the future?
          <br />
          <span className="text-primary-200">Start free today.</span>
        </h2>
        <p className="text-lg text-primary-100 mb-10 max-w-2xl mx-auto">
          No credit card required. Set up your workspace in minutes. Cancel anytime. Your first 14 days are on us.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 text-sm font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-colors shadow-xl"
          >
            Get Started Free
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white text-sm font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Watch Demo
          </a>
        </div>
      </div>
    </section>
  );
}
