import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-4xl font-bold mb-8"
          style={{ color: COLORS.secondary }}
        >
          Privacy Policy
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
              Introduction
            </h2>
            <p className="mb-4">
              {SITE_CONFIG.name} is committed to protecting your privacy. This Privacy
              Policy explains how we collect, use, and safeguard your information when you
              use our service.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Information We Collect
            </h2>
            <p className="mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>PDF documents you upload (processed locally, not stored)</li>
              <li>Questions and queries you submit</li>
              <li>Usage data and analytics</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              How We Use Your Information
            </h2>
            <p className="mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Process and analyze your PDF documents</li>
              <li>Provide AI-powered responses to your questions</li>
              <li>Improve our service and user experience</li>
              <li>Send important updates about our service</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Data Security
            </h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your information.
              Your PDF documents are processed in real-time and are not permanently
              stored on our servers.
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
              If you have any questions about this Privacy Policy, please contact us at
              privacy@yappdf.ai
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
