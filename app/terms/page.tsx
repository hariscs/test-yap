import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-4xl font-bold mb-8"
          style={{ color: COLORS.secondary }}
        >
          Terms of Service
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
              Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing and using {SITE_CONFIG.name}, you accept and agree to be bound
              by the terms and provision of this agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Use License
            </h2>
            <p className="mb-4">
              Permission is granted to temporarily use {SITE_CONFIG.name} for personal,
              non-commercial transitory viewing only. This is the grant of a license, not
              a transfer of title.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              User Responsibilities
            </h2>
            <p className="mb-4">You agree not to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Upload malicious or inappropriate content</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Use the service for illegal purposes</li>
              <li>Violate any applicable laws or regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Disclaimer
            </h2>
            <p className="mb-4">
              The materials on {SITE_CONFIG.name} are provided on an as is basis.
              {SITE_CONFIG.name} makes no warranties, expressed or implied, and hereby
              disclaims and negates all other warranties including, without limitation,
              implied warranties or conditions of merchantability, fitness for a
              particular purpose, or non-infringement of intellectual property or other
              violation of rights.
            </p>
          </section>

          <section className="mb-8">
            <h2
              className="text-2xl font-semibold mb-4"
              style={{ color: COLORS.secondary }}
            >
              Contact
            </h2>
            <p className="mb-4">
              Questions about the Terms of Service should be sent to us at
              legal@yappdf.ai
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
