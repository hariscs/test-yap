import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function PricingPage() {
  return (
    <main
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-6xl mx-auto">
        <h1
          className="text-4xl font-bold mb-4 text-center"
          style={{ color: COLORS.secondary }}
        >
          Simple, Transparent Pricing
        </h1>
        <p
          className="text-center mb-12 text-lg"
          style={{ color: COLORS.textSecondary }}
        >
          Choose the plan that works best for you
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free Plan */}
          <div
            className="rounded-xl shadow-lg p-8"
            style={{ backgroundColor: COLORS.white }}
          >
            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: COLORS.secondary }}
            >
              Free
            </h3>
            <p className="mb-6" style={{ color: COLORS.textSecondary }}>
              Perfect for trying out {SITE_CONFIG.name}
            </p>
            <div className="mb-6">
              <span
                className="text-4xl font-bold"
                style={{ color: COLORS.textPrimary }}
              >
                $0
              </span>
              <span style={{ color: COLORS.textSecondary }}>/month</span>
            </div>
            <ul className="space-y-3 mb-8" style={{ color: COLORS.textSecondary }}>
              <li>5 PDFs per day</li>
              <li>Basic AI responses</li>
              <li>Up to 10 pages per PDF</li>
              <li>Community support</li>
            </ul>
            <button className="btn-secondary w-full">Get Started</button>
          </div>

          {/* Pro Plan */}
          <div
            className="rounded-xl shadow-xl p-8 border-2 relative"
            style={{
              backgroundColor: COLORS.white,
              borderColor: COLORS.primary,
            }}
          >
            <div
              className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-1 rounded-full text-sm font-semibold"
              style={{
                backgroundColor: COLORS.primary,
                color: COLORS.white,
              }}
            >
              Popular
            </div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: COLORS.secondary }}
            >
              Pro
            </h3>
            <p className="mb-6" style={{ color: COLORS.textSecondary }}>
              For professionals and power users
            </p>
            <div className="mb-6">
              <span
                className="text-4xl font-bold"
                style={{ color: COLORS.textPrimary }}
              >
                $19
              </span>
              <span style={{ color: COLORS.textSecondary }}>/month</span>
            </div>
            <ul className="space-y-3 mb-8" style={{ color: COLORS.textSecondary }}>
              <li>Unlimited PDFs</li>
              <li>Advanced AI responses</li>
              <li>Unlimited pages</li>
              <li>Priority support</li>
              <li>All specialized tools</li>
            </ul>
            <button className="btn-primary w-full">Upgrade to Pro</button>
          </div>

          {/* Enterprise Plan */}
          <div
            className="rounded-xl shadow-lg p-8"
            style={{ backgroundColor: COLORS.white }}
          >
            <h3
              className="text-2xl font-bold mb-2"
              style={{ color: COLORS.secondary }}
            >
              Enterprise
            </h3>
            <p className="mb-6" style={{ color: COLORS.textSecondary }}>
              For teams and organizations
            </p>
            <div className="mb-6">
              <span
                className="text-4xl font-bold"
                style={{ color: COLORS.textPrimary }}
              >
                Custom
              </span>
            </div>
            <ul className="space-y-3 mb-8" style={{ color: COLORS.textSecondary }}>
              <li>Everything in Pro</li>
              <li>Team collaboration</li>
              <li>Custom integrations</li>
              <li>Dedicated support</li>
              <li>SLA guarantee</li>
            </ul>
            <button className="btn-secondary w-full">Contact Sales</button>
          </div>
        </div>
      </div>
    </main>
  );
}
