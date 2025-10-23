'use client';

import { useState } from 'react';
import { COLORS, SITE_CONFIG } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In production, replace this with actual form submission logic
    console.log('Form submitted:', formData);

    setIsSubmitting(false);
    setSubmitStatus('success');

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubmitStatus('idle');
    }, 5000);
  };

  return (
    <main
      className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: COLORS.background }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: COLORS.secondary }}
          >
            Contact Us
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: COLORS.textSecondary }}
          >
            Have questions or feedback? We would love to hear from you. Fill out the form below and we will get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div
            className="md:col-span-2 rounded-xl shadow-lg p-8"
            style={{ backgroundColor: COLORS.white }}
          >
            <h2
              className="text-2xl font-semibold mb-6"
              style={{ color: COLORS.secondary }}
            >
              Send us a Message
            </h2>

            {submitStatus === 'success' && (
              <div
                className="mb-6 p-4 rounded-lg"
                style={{
                  backgroundColor: `${COLORS.accent}20`,
                  border: `1px solid ${COLORS.accent}`,
                }}
              >
                <p
                  className="text-sm font-medium flex items-center gap-2"
                  style={{ color: COLORS.accent }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Message sent successfully! We will get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                    style={{ color: COLORS.secondary }}
                  >
                    Name <span style={{ color: COLORS.error }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                    style={{ color: COLORS.secondary }}
                  >
                    Email <span style={{ color: COLORS.error }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  Subject <span style={{ color: COLORS.error }}>*</span>
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                  style={{ color: COLORS.secondary }}
                >
                  Message <span style={{ color: COLORS.error }}>*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Tell us more about your inquiry..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full md:w-auto px-8"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Get in Touch Card */}
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: COLORS.white, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}
            >
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: COLORS.secondary }}
              >
                Get in Touch
              </h3>
              <div className="space-y-4" style={{ color: COLORS.textSecondary }}>
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: COLORS.primary }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                      Email
                    </p>
                    <p className="text-sm">hello@yappdf.ai</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                    style={{ color: COLORS.primary }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: COLORS.textPrimary }}>
                      Response Time
                    </p>
                    <p className="text-sm">Within 24-48 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div
              className="rounded-xl p-6"
              style={{ backgroundColor: COLORS.gray50 }}
            >
              <h3
                className="text-xl font-semibold mb-4"
                style={{ color: COLORS.secondary }}
              >
                Other Ways to Reach Us
              </h3>
              <div className="space-y-3 text-sm" style={{ color: COLORS.textSecondary }}>
                <div>
                  <p className="font-semibold" style={{ color: COLORS.textPrimary }}>
                    General Inquiries
                  </p>
                  <p>hello@yappdf.ai</p>
                </div>
                <div>
                  <p className="font-semibold" style={{ color: COLORS.textPrimary }}>
                    Technical Support
                  </p>
                  <p>support@yappdf.ai</p>
                </div>
                <div>
                  <p className="font-semibold" style={{ color: COLORS.textPrimary }}>
                    Business Partnerships
                  </p>
                  <p>business@yappdf.ai</p>
                </div>
                <div>
                  <p className="font-semibold" style={{ color: COLORS.textPrimary }}>
                    Press & Media
                  </p>
                  <p>press@yappdf.ai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
