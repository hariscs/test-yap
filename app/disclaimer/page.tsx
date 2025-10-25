"use client";

import { AlertTriangle } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import { getCurrentDate } from "@/lib/utils/date";
import Toast from "@/app/components/Toast";

export default function ToolDisclaimerPage() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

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
                        Understand the usage terms and limitations of <strong>{toolConfig.name}</strong>.
                    </p>

                    <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <strong>Last updated:</strong> {getCurrentDate()}
                    </div>
                </div>

                {/* Disclaimer Content */}
                <div className="space-y-12 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {/* Introduction */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            Introduction
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.introduction }} />
                        </div>
                    </section>

                    {/* No Warranty */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            1. No Warranty
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.noWarranty }} />
                        </div>
                    </section>

                    {/* Accuracy Limitation */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            2. Accuracy of Information
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.accuracyLimitation }} />
                        </div>
                    </section>

                    {/* Professional Advice Warning */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            3. Not Professional Advice
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.professionalAdviceWarning }} />
                        </div>
                    </section>

                    {/* Liability Limitation */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            4. Limitation of Liability
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.liabilityLimitation }} />
                        </div>
                    </section>

                    {/* External Links */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            5. External Links
                        </h2>
                        <div className="space-y-4">
                            <p dangerouslySetInnerHTML={{ __html: legalContent.disclaimer.externalLinks }} />
                        </div>
                    </section>

                    {/* Contact Section */}
                    <section>
                        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                            Contact
                        </h2>
                        <div className="space-y-4">
                            <p>
                                For any questions or concerns regarding this disclaimer, please contact us at:
                            </p>
                            <p>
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
            </main>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
