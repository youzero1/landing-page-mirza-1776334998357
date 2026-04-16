const steps = [
  {
    number: '01',
    title: 'Create your workspace',
    description: 'Sign up in seconds and invite your entire team. Set up your workspace with your branding, permissions, and preferences.',
    image: (
      <div className="bg-primary-50 rounded-xl p-6 space-y-3">
        <div className="h-4 bg-primary-200 rounded w-3/4"></div>
        <div className="h-4 bg-primary-100 rounded w-1/2"></div>
        <div className="h-8 bg-primary-500 rounded-lg w-32 mt-4"></div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Connect your tools',
    description: 'Integrate with your existing stack in one click. GitHub, Slack, Jira, Figma — Nexus brings everything together seamlessly.',
    image: (
      <div className="bg-gray-50 rounded-xl p-6 grid grid-cols-4 gap-3">
        {['G', 'S', 'J', 'F', 'N', 'L', 'Z', 'D'].map((l, i) => (
          <div key={i} className="aspect-square bg-white rounded-lg border border-gray-200 flex items-center justify-center text-sm font-bold text-gray-500 shadow-sm">
            {l}
          </div>
        ))}
      </div>
    ),
  },
  {
    number: '03',
    title: 'Automate & ship faster',
    description: 'Set up workflows, automate repetitive tasks, and ship features faster than ever. Nexus handles the complexity so you can focus on building.',
    image: (
      <div className="bg-gray-50 rounded-xl p-6 space-y-2">
        {['Build started', 'Tests passed ✓', 'Deployed to prod ✓'].map((item, i) => (
          <div key={i} className={`flex items-center gap-3 bg-white rounded-lg border px-3 py-2 text-xs font-medium ${
            i === 0 ? 'border-primary-200 text-primary-600' : 'border-gray-100 text-gray-600'
          }`}>
            <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary-400 animate-pulse' : 'bg-emerald-400'}`}></div>
            {item}
          </div>
        ))}
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary-50 text-primary-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">How It Works</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Up and running in
            <span className="text-primary-600"> minutes</span>
          </h2>
          <p className="text-lg text-gray-500">
            Getting started with Nexus is simple. Follow three easy steps and your team will be shipping faster before the end of the day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-primary-200 to-transparent z-0" style={{ width: 'calc(100% - 3rem)', left: 'calc(100% + 1rem)' }}></div>
              )}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow relative z-10">
                <span className="inline-block text-5xl font-black text-primary-100 leading-none mb-4">{step.number}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{step.description}</p>
                {step.image}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
