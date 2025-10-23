import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function CookiesPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-4xl font-bold mb-8"
          style={{ color: COLORS.secondary }}
        >
          Cookie Policy
        </h1>

        <div
          className="prose max-w-none"
          style={{ color: COLORS.textSecondary }}
        >
          <p className="mb-6">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              What Are Cookies
            </h2>
            <p className="mb-4">
              Cookies are small text files that are placed on your computer or mobile
              device when you visit a website. They are widely used to make websites work
              more efficiently and provide information to website owners.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              How We Use Cookies
            </h2>
            <p className="mb-4">
              {SITE_CONFIG.name} uses cookies to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Remember your preferences and settings</li>
              <li>Understand how you use our service</li>
              <li>Improve your user experience</li>
              <li>Analyze site traffic and usage patterns</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Types of Cookies We Use
            </h2>
            <ul className="list-disc pl-6 mb-4">
              <li>
                <strong>Essential Cookies:</strong> Required for the website to function
                properly
              </li>
              <li>
                <strong>Analytics Cookies:</strong> Help us understand how visitors
                interact with our website
              </li>
              <li>
                <strong>Preference Cookies:</strong> Remember your settings and
                preferences
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Managing Cookies
            </h2>
            <p className="mb-4">
              You can control and manage cookies in various ways. Please note that
              removing or blocking cookies can impact your user experience and parts of
              our website may no longer be fully accessible.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about our use of cookies, please contact us at
              privacy@yappdf.ai
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
