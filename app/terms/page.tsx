"use client";

import { FileText } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import { getCurrentDate } from "@/lib/utils/date";
import Toast from "@/app/components/Toast";

export default function TermsAndConditions() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();
    return (
        <>
            <div className="max-w-4xl mx-auto px-6 py-16" style={{ backgroundColor: 'var(--bg-page)' }}>
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="flex justify-center mb-8">
                        <div className="p-4 rounded-full" style={{ backgroundColor: 'var(--bg-accent)' }}>
                            <FileText className="w-12 h-12" style={{ color: 'var(--primary)' }} />
                        </div>
                    </div>

                    <h1 className="text-5xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Terms and Conditions</h1>

                    <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        Please read these terms carefully before using our tools and services.
                    </p>

                    <div className="text-sm mb-12" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Last updated:</strong> {getCurrentDate()}
                    </div>
                </div>

                {/* Terms and Conditions Content */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>1. Acceptance of Terms</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                By accessing <strong>{SITE_CONFIG.name}</strong>, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree, you should not use this website.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>2. Use of Service</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>All services provided on <strong>{SITE_CONFIG.name}</strong> are subject to these terms.</p>
                            <p>Our AI-powered PDF chat service allows you to upload PDF documents and interact with them through natural language conversations.</p>
                            <p>You are solely responsible for the content you upload and how you use the AI-generated responses.</p>
                            <p>Services are provided &quot;as is&quot; without warranties of any kind.</p>
                            <p>You should not upload highly confidential, sensitive, or legally protected documents that you wouldn&apos;t want processed by third-party AI services.</p>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>3. Intellectual Property</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                All content, design, code, and features available on <strong>{SITE_CONFIG.name}</strong> are the intellectual property of {SITE_CONFIG.name} unless otherwise noted.
                            </p>
                            <p>
                                You may not copy, reproduce, distribute, or resell our service without prior written permission.
                            </p>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>4. User Accounts and Authentication</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                <strong>{SITE_CONFIG.name}</strong> uses <strong>Google Sign-In</strong> for user authentication. By creating an account or signing in:
                            </p>
                            <ul className="list-disc pl-6 space-y-2">
                                <li>You agree to provide accurate information</li>
                                <li>You are responsible for maintaining the security of your account</li>
                                <li>You agree to Google's <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline" style={{ color: 'var(--primary)' }}>Terms of Service</a></li>
                                <li>You acknowledge that we use Firebase (a Google service) for authentication</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>5. Third-Party Services</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                <strong>{SITE_CONFIG.name}</strong> uses third-party AI services to process your PDF documents and enable chat functionality.
                            </p>
                            <p>
                                We use Firebase (Google) for authentication and session management.
                            </p>
                            <p>
                                By using our service, you acknowledge that your uploaded documents will be processed by these third-party AI services.
                            </p>
                            <p>
                                We are not responsible for the content or services offered by any third-party sites you may access through links on {SITE_CONFIG.name}.
                            </p>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>6. Limitation of Liability</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                <strong>{SITE_CONFIG.name}</strong> is not responsible for any errors, inaccuracies, or losses resulting from the use of our service or AI-generated responses.
                            </p>
                            <p>
                                We make no guarantees regarding the accuracy, completeness, or reliability of AI-generated content or document analysis.
                            </p>
                            <p>
                                You agree to use our service entirely at your own risk and should verify any important information independently.
                            </p>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>6. User Responsibilities</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                You agree not to use <strong>{SITE_CONFIG.name}</strong> for illegal activities or purposes that could harm, disable, or overburden the site.
                            </p>
                            <p>
                                You must not attempt to gain unauthorized access to our systems or modify any part of the site.
                            </p>
                            <p>
                                You must not upload malicious content, copyrighted materials you don&apos;t have rights to, or use the service to violate any laws or regulations.
                            </p>
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>7. Modifications to the Service</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                We reserve the right to update, modify, or discontinue any tool or feature at any time without notice.
                            </p>
                            <p>
                                These Terms may be updated occasionally; continued use of the site indicates acceptance of the revised Terms.
                            </p>
                        </div>
                    </section>

                    {/* Section 8 */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>8. Governing Law</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                These Terms shall be governed by and construed in accordance with the applicable local laws of the country or jurisdiction in which the user resides. Any disputes arising shall be subject to the courts of that jurisdiction.
                            </p>
                        </div>
                    </section>

                    {/* Section 9 - Contact */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>9. Contact Information</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>
                                For questions regarding these Terms, please contact us at:
                            </p>
                            <p>
                                <button
                                    onClick={() => copyEmail(SITE_CONFIG.email)}
                                    className="transition-colors cursor-pointer hover:underline"
                                    style={{ color: 'var(--text-secondary)' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                                >
                                    {SITE_CONFIG.email}
                                </button>
                            </p>
                        </div>
                    </section>
                </div>
            </div>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}