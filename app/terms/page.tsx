"use client";

import { FileText } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import { getCurrentDate } from "@/lib/utils/date";
import Toast from "@/app/components/Toast";

export default function ToolTermsAndConditions() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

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
                        Please read these terms carefully before using {toolConfig.name}.
                    </p>

                    <div className="text-sm mb-12" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Last updated:</strong> {getCurrentDate()}
                    </div>
                </div>

                {/* Terms and Conditions Content */}
                <div className="space-y-12">
                    {/* Introduction */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>1. Acceptance of Terms</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.introduction }} />
                        </div>
                    </section>

                    {/* Service Description */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>2. Use of Service</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.serviceDescription }} />
                        </div>
                    </section>

                    {/* User Responsibilities */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>3. User Responsibilities</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>By using this service, you agree to:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                {legalContent.terms.userResponsibilities.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Prohibited Uses */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>4. Prohibited Uses</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p>You must not:</p>
                            <ul className="list-disc pl-6 space-y-2">
                                {legalContent.terms.prohibitedUses.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Intellectual Property */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>5. Intellectual Property</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.intellectualProperty }} />
                        </div>
                    </section>

                    {/* Limitation of Liability */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>6. Limitation of Liability</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.limitationOfLiability }} />
                        </div>
                    </section>

                    {/* Disclaimer */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>7. Disclaimer</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.disclaimer }} />
                        </div>
                    </section>

                    {/* Termination */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>8. Termination</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.termination }} />
                        </div>
                    </section>

                    {/* Governing Law */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>9. Governing Law</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.governingLaw }} />
                        </div>
                    </section>

                    {/* Changes to Terms */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>10. Changes to Terms</h2>
                        <div className="space-y-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            <p dangerouslySetInnerHTML={{ __html: legalContent.terms.changes }} />
                        </div>
                    </section>

                    {/* Contact Section */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            Contact Us
                        </h2>
                        <div className="space-y-4" style={{ color: 'var(--text-secondary)' }}>
                            <p className="leading-relaxed">
                                If you have any questions about these Terms and Conditions, contact us at:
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

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
