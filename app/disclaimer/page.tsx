"use client";

import { AlertTriangle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import { getCurrentDate } from "@/lib/utils/date";
import Toast from "@/app/components/Toast";

export default function DisclaimerPage() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    return (
        <>
            <main className="max-w-4xl mx-auto px-6 py-16" style={{ backgroundColor: 'var(--bg-page)' }}>
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="flex justify-center mb-8">
                        <div className="p-4 rounded-full" style={{ backgroundColor: 'var(--bg-accent)' }}>
                            <AlertTriangle className="w-12 h-12" style={{ color: 'var(--primary)' }} />
                        </div>
                    </div>

                    <h1 className="text-5xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Disclaimer</h1>

                    <p className="text-xl mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        Understand the usage terms and limitations of <strong>{SITE_CONFIG.name}</strong>&apos;s AI-powered PDF chat service.
                    </p>

                    <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Last updated:</strong> {getCurrentDate()}
                    </div>
                </div>

                {/* Disclaimer Content */}
                <div className="space-y-12 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Introduction</h2>
                        <div className="space-y-4">
                            <p>
                                The AI-powered services and content provided on <strong>{SITE_CONFIG.name}</strong> are designed for general informational and educational purposes. By accessing or using this website, you agree to this disclaimer. If you do not agree, please discontinue use immediately.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>1. Accuracy of Information</h2>
                        <div className="space-y-4">
                            <p>
                                We strive to provide accurate AI-powered document analysis on <strong>{SITE_CONFIG.name}</strong>, yet we cannot guarantee that AI-generated responses, summaries, or interpretations are always complete, current, or error-free. AI models may hallucinate, misinterpret, or provide incorrect information.
                            </p>
                            <p>
                                Always verify important information independently before making decisions based on AI-generated responses, especially for legal, medical, financial, or other critical matters.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>2. No Professional Advice</h2>
                        <div className="space-y-4">
                            <p>
                                Nothing on <strong>{SITE_CONFIG.name}</strong> should be interpreted as professional legal, medical, financial, or any other form of professional advice.
                            </p>
                            <ul className="list-disc pl-8 space-y-2">
                                <li>Our AI service does not provide professional guidance for any specific situation.</li>
                                <li>AI-generated responses are for informational purposes only.</li>
                                <li>The service is a convenience tool and should not substitute professional consultation.</li>
                            </ul>
                            <p>
                                Consult qualified professionals for guidance on legal, medical, financial, or other important matters.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>3. Limitation of Liability</h2>
                        <div className="space-y-4">
                            <p>
                                <strong>{SITE_CONFIG.name}</strong>, its creators, and affiliates are not liable for any direct or indirect damages resulting from the use of our website or AI services, including but not limited to:
                            </p>
                            <ul className="list-disc pl-8 space-y-2">
                                <li>Inaccurate, misleading, or incorrect AI-generated responses.</li>
                                <li>Errors, omissions, or misinterpretations in document analysis.</li>
                                <li>Legal, financial, or reputational damages from relying on AI-generated information.</li>
                                <li>Data breaches or privacy issues related to third-party AI services.</li>
                            </ul>
                            <p>Your use of the site is entirely at your own risk.</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>4. External Links</h2>
                        <div className="space-y-4">
                            <p>
                                Our website may include links to third-party sites. We do not control or endorse the content, accuracy, or availability of external resources and are not responsible for any losses arising from their use. Follow external links at your discretion.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>5. No Warranties</h2>
                        <div className="space-y-4">
                            <p>
                                All services and materials on <strong>{SITE_CONFIG.name}</strong> are provided on an <strong>&quot;as is&quot;</strong> and <strong>&quot;as available&quot;</strong> basis. We do not warrant that:
                            </p>
                            <ul className="list-disc pl-8 space-y-2">
                                <li>The website will be uninterrupted, timely, or error-free.</li>
                                <li>AI services will be free from bugs, defects, or security issues.</li>
                                <li>AI-generated responses will be accurate, complete, or suitable for your purposes.</li>
                                <li>Your uploaded documents will remain confidential when processed by third-party AI services.</li>
                            </ul>
                            <p>We may update, modify, or remove features at any time without notice.</p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>6. User Responsibility</h2>
                        <div className="space-y-4">
                            <p>
                                By using our site, you agree that:
                            </p>
                            <ul className="list-disc pl-8 space-y-2">
                                <li>You will verify all AI-generated information before relying on it for important decisions.</li>
                                <li>You are responsible for ensuring compliance with applicable privacy laws and regulations.</li>
                                <li>You acknowledge that AI processing may have limitations, biases, and inaccuracies.</li>
                                <li>You understand that your documents are processed by third-party AI services.</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>7. Changes to This Disclaimer</h2>
                        <div className="space-y-4">
                            <p>
                                <strong>{SITE_CONFIG.name}</strong> may revise this disclaimer at any time without prior notice. Updates become effective immediately once posted. We encourage you to review this page periodically.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>8. Contact Us</h2>
                        <div className="space-y-4">
                            <p>Questions about this disclaimer? Reach out to us at:</p>
                            <button
                                onClick={() => copyEmail(SITE_CONFIG.email)}
                                className="transition-colors cursor-pointer hover:underline"
                                style={{ color: 'var(--text-secondary)' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                            >
                                {SITE_CONFIG.email}
                            </button>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>9. Acknowledgment</h2>
                        <div className="space-y-4">
                            <p>
                                By continuing to use <strong>{SITE_CONFIG.name}</strong>, you confirm that you have read, understood, and agree to the terms of this disclaimer.
                            </p>
                        </div>
                    </section>
                </div>
            </main>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
