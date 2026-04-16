const testimonials = [
  {
    quote: "Nexus completely transformed how our engineering team ships features. We went from weekly deploys to multiple times per day — and our team is actually happier.",
    name: "Sarah Chen",
    role: "CTO at Orbit Health",
    avatar: "SC",
    color: "from-pink-400 to-rose-500",
  },
  {
    quote: "We evaluated 12 different tools before choosing Nexus. The combination of real-time collaboration and powerful automations is unmatched. It's become the backbone of our entire operation.",
    name: "Marcus Williams",
    role: "VP of Engineering at FlowScale",
    avatar: "MW",
    color: "from-blue-400 to-primary-500",
  },
  {
    quote: "The analytics alone are worth every penny. We finally have visibility into what our users actually do, and our NPS went from 32 to 71 within three months of switching.",
    name: "Priya Sharma",
    role: "Head of Product at Luma AI",
    avatar: "PS",
    color: "from-purple-400 to-violet-500",
  },
  {
    quote: "Onboarding was a breeze. We had our entire team of 50 up and running in under an hour. The support team is also incredibly responsive and helpful.",
    name: "Daniel Park",
    role: "Co-founder at Stackify",
    avatar: "DP",
    color: "from-green-400 to-emerald-500",
  },
  {
    quote: "Security was our #1 concern as a fintech. Nexus's SOC 2 certification, SSO integration, and granular permissions gave us confidence to roll it out company-wide.",
    name: "Emily Torres",
    role: "CISO at PayVault",
    avatar: "ET",
    color: "from-yellow-400 to-orange-400",
  },
  {
    quote: "I was skeptical that another tool could actually save us time. But within the first week, we'd automated 3 hours of daily manual work. Nexus pays for itself many times over.",
    name: "James O'Brien",
    role: "Engineering Lead at Craftly",
    avatar: "JO",
    color: "from-cyan-400 to-teal-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">Testimonials</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Loved by teams
            <span className="text-primary-600"> worldwide</span>
          </h2>
          <p className="text-lg text-gray-500">
            Don't take our word for it. Here's what real teams building real products have to say about Nexus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4">
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="text-sm text-gray-600 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
