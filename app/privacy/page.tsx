"use client";

import { Shield } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import Toast from "@/app/components/Toast";

export default function ToolPrivacyPolicy() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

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
                        Your privacy matters to us. Learn how we handle your information at {toolConfig.name}.
                    </p>

                    <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        <strong>Last updated:</strong> October 2025
                    </div>
                </div>

                {/* Privacy Policy Content */}
                <div className="space-y-12">
                    {/* Introduction */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            1. Introduction
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: legalContent.privacy.introduction }} />
                        </div>
                    </section>

                    {/* Data Collection */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            2. Information We Collect
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">We collect the following information:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                {legalContent.privacy.dataCollection.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Data Usage */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            3. How We Use Your Information
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">We use your information for:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                {legalContent.privacy.dataUsage.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Data Storage */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            4. Data Storage and Retention
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: legalContent.privacy.dataStorage }} />
                        </div>
                    </section>

                    {/* Data Sharing */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            5. Data Sharing
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: legalContent.privacy.dataSharing }} />
                        </div>
                    </section>

                    {/* User Rights */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            6. Your Rights
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">You have the following rights:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                {legalContent.privacy.userRights.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Cookies */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            7. Cookies and Tracking
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: legalContent.privacy.cookies }} />
                        </div>
                    </section>

                    {/* GDPR Compliance */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            8. GDPR Compliance (EU Users)
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: legalContent.privacy.gdprCompliance }} />
                        </div>
                    </section>

                    {/* Contact Section */}
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            Contact Us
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
