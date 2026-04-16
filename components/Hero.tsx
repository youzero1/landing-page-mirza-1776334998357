'use client';

import { useState } from 'react';

export default function Hero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <section className="pt-24 pb-20 bg-gradient-to-b from-primary-50 via-white to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-4 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
            Now in public beta — Join 10,000+ teams
          </span>
        </div>

        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight">
            Build the future,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">
              ship without limits
            </span>
          </h1>
          <p className="mt-6 text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Nexus gives your team the tools to collaborate in real-time, automate repetitive workflows, and scale your product from zero to millions—without the complexity.
          </p>
        </div>

        {/* CTA Form */}
        <div className="flex justify-center mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
              required
            />
            <button
              type="submit"
              className="bg-primary-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors shadow-md shadow-primary-200 whitespace-nowrap"
            >
              Start for Free
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mb-14">
          No credit card required &bull; Free 14-day trial &bull; Cancel anytime
        </p>

        {/* Hero Image / Dashboard Mockup */}
        <div className="relative max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-3xl opacity-10 scale-105"></div>
          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-2xl overflow-hidden">
            {/* Mockup Top Bar */}
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="mx-auto bg-white border border-gray-200 rounded-lg px-6 py-1 text-xs text-gray-400">app.nexus.io/dashboard</div>
            </div>
            {/* Mockup Content */}
            <div className="p-6 bg-gray-50 min-h-[340px] flex flex-col gap-4">
              {/* Stat Cards */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Active Users', value: '24,892', change: '+12%', up: true },
                  { label: 'Revenue MTD', value: '$142,300', change: '+8.4%', up: true },
                  { label: 'Deployments', value: '1,204', change: '+31%', up: true },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <p className="text-xs text-gray-400 font-medium mb-1">{stat.label}</p>
                    <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                      {stat.change}
                    </span>
                  </div>
                ))}
              </div>
              {/* Chart Placeholder */}
              <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm flex-1">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-gray-700">Growth Overview</p>
                  <span className="text-xs text-gray-400">Last 30 days</span>
                </div>
                <div className="flex items-end gap-2 h-28">
                  {[40, 60, 45, 80, 70, 90, 65, 95, 75, 100, 85, 110].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-primary-500 to-primary-300 rounded-t-sm opacity-80"
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logos */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-400 mb-6 font-medium">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
            {['Stripe', 'Notion', 'Linear', 'Vercel', 'Figma', 'Loom'].map((brand) => (
              <span key={brand} className="text-lg font-bold text-gray-500 tracking-tight">{brand}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
