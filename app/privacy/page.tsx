"use client";

import { Shield } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import Toast from "@/app/components/Toast";

export default function PrivacyPolicy() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    return (
        <>
        <div className="min-h-screen py-16 md:py-24 transition-colors duration-300" style={{ backgroundColor: 'var(--bg-page)' }}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-8">
                        <div className="p-4 rounded-full" style={{ backgroundColor: 'var(--bg-accent)' }}>
                            <Shield className="w-12 h-12" style={{ color: 'var(--primary)' }} />
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                        Privacy Policy
                    </h1>

                    <p className="text-xl leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                        Your privacy matters to us. Learn how we handle your information at {SITE_CONFIG.name}.
                    </p>

                    <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        <strong>Last updated:</strong> January 2025
                    </div>
                </div>

                {/* Privacy Policy Content */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            1. How We Handle Your PDF Files
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                <strong>{SITE_CONFIG.name}</strong> uses AI to analyze and chat with your PDF documents. When you upload a PDF:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Your PDF is temporarily processed by our AI service to extract and understand the content</li>
                                <li>We do not permanently store your uploaded PDF files on our servers</li>
                                <li>PDF content is processed securely and deleted after your session ends</li>
                                <li>Chat conversations may be temporarily stored to provide you with context during your session</li>
                            </ul>
                            <p className="leading-relaxed">
                                <strong>Important:</strong> Do not upload highly confidential or sensitive documents that you wouldn&apos;t want processed by third-party AI services.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            2. Information We May Collect Automatically
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                When you use our site, basic information such as your browser type, device, and pages visited may be collected through cookies or similar technologies for analytics purposes.
                            </p>
                            <p className="leading-relaxed">
                                These are non-identifiable and used to improve user experience and site performance.
                            </p>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            3. Google Authentication
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                <strong>{SITE_CONFIG.name}</strong> uses <strong>Google Sign-In</strong> for user authentication. When you choose to sign in with Google:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>We collect your Google account email address, name, and profile picture</li>
                                <li>This information is used solely for authentication and account management</li>
                                <li>We use Firebase Authentication (a Google service) to securely manage user sessions</li>
                                <li>Your Google credentials are never stored on our servers</li>
                                <li>You can revoke access at any time through your Google Account settings</li>
                            </ul>
                            <p className="leading-relaxed">
                                By using Google Sign-In, you agree to Google&apos;s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: 'var(--primary)' }}>Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: 'var(--primary)' }}>Terms of Service</a>.
                            </p>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            4. Third-Party Services & AI Processing
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                We use the following third-party services:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li><strong>AI Services:</strong> Your PDF content is processed by third-party AI services to enable chat functionality and document understanding</li>
                                <li><strong>Firebase (Google):</strong> For authentication and session management</li>
                                <li><strong>Analytics tools:</strong> To understand how users interact with our site and improve user experience</li>
                            </ul>
                            <p className="leading-relaxed">
                                Any third-party services we use are carefully selected to respect user privacy and comply with applicable data protection regulations. However, when you upload a PDF, your document content is shared with AI processing services.
                            </p>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            5. Use of Information
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">Any automatically collected information may be used for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>Improving our website performance and usability</li>
                                <li>Understanding user behavior and preferences</li>
                                <li>Monitoring site traffic and usage patterns</li>
                                <li>Identifying and fixing technical issues</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            6. Data Security
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                We take reasonable measures to protect your data during transmission and processing. However, no method of transmission over the internet is 100% secure.
                            </p>
                            <p className="leading-relaxed">
                                Your PDF files are processed through secure connections and are not permanently stored. Session data and conversations are automatically deleted after your session expires.
                            </p>
                            <p className="leading-relaxed">
                                Third-party analytics providers may collect anonymized data according to their privacy policies.
                            </p>
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            7. External Links
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                Our website may contain links to external websites. We are not responsible for the content or privacy practices of those third-party sites. Please review their privacy policies before sharing any information.
                            </p>
                        </div>
                    </section>

                    {/* Section 8 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            8. Children&apos;s Privacy
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                <strong>{SITE_CONFIG.name}</strong> is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.
                            </p>
                        </div>
                    </section>

                    {/* Section 9 */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            9. Changes to this Policy
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                We may update this Privacy Policy at any time to reflect changes in our practices or for legal, operational, or regulatory reasons. Changes will be posted on this page with an updated &quot;Last updated&quot; date.
                            </p>
                        </div>
                    </section>

                    {/* Section 10 - Contact */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            10. Contact Us
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                If you have any questions about this Privacy Policy, contact us at:
                            </p>
                            <p className="leading-relaxed">
                                <button
                                    onClick={() => copyEmail(SITE_CONFIG.email)}
                                    className="underline hover:no-underline transition-colors font-medium cursor-pointer"
                                    style={{ color: 'var(--primary)' }}
                                >
                                    {SITE_CONFIG.email}
                                </button>
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>

        <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}