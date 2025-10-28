"use client";

import { Mail, HelpCircle, Clock } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import Toast from "@/app/components/Toast";
import LegalPageLayout from "@/app/components/LegalPageLayout";
import { COLORS } from "@/lib/constants";

export default function Contact() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <>
            <LegalPageLayout>
                {/* Header Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-6">
                            <Mail className="w-4 h-4" style={{ color: COLORS.accent }} />
                            <span className="text-sm font-bold uppercase tracking-wider" style={{ color: COLORS.accent }}>
                                Get In Touch
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                            <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Contact {toolConfig.name}
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: COLORS.textSecondary }}>
                            {legalContent.contact.introduction}
                        </p>
                    </div>
                </section>

                {/* Main Email Card */}
                <section className="py-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="relative p-10 sm:p-12 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600">
                            {/* Pattern Overlay */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                            </div>

                            <div className="relative z-10 text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md mb-6 shadow-lg">
                                    <Mail className="w-10 h-10 text-white" strokeWidth={2.5} />
                                </div>

                                <h2 className="text-3xl font-bold mb-4 text-white font-display">General Contact</h2>

                                <button
                                    onClick={() => copyEmail(SITE_CONFIG.email)}
                                    className="group inline-flex items-center gap-3 text-2xl sm:text-3xl font-bold text-white transition-all cursor-pointer px-6 py-3 rounded-xl hover:bg-white/20 backdrop-blur-sm"
                                >
                                    <Mail className="w-7 h-7 group-hover:scale-110 transition-transform" />
                                    {SITE_CONFIG.email}
                                </button>

                                <p className="text-white/90 mt-6 text-lg">
                                    {legalContent.contact.responseTime}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Options */}
                <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white/50 to-purple-50/30">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display" style={{ color: COLORS.textPrimary }}>
                                How Can We Help?
                            </h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {legalContent.contact.supportedIssues.map((issue, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                                >
                                    <HelpCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLORS.accent }} />
                                    <span className="text-base" style={{ color: COLORS.textSecondary }}>{issue}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Response Time Info */}
                <section className="py-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-sm p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-lg">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg bg-gradient-to-br from-blue-500 to-indigo-500">
                                    <Clock className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold mb-2 font-display" style={{ color: COLORS.textPrimary }}>
                                        Response Time
                                    </h3>
                                    <p className="text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                        {legalContent.contact.responseTime}
                                    </p>
                                </div>
                            </div>
                            <p className="text-base leading-relaxed pl-16" style={{ color: COLORS.textSecondary }}>
                                For urgent security issues, please mark your email as "URGENT" in the subject line. We prioritize security-related concerns and will respond as quickly as possible.
                            </p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-4 font-display" style={{ color: COLORS.textPrimary }}>
                            Prefer to try it first?
                        </h2>
                        <p className="text-lg mb-6" style={{ color: COLORS.textSecondary }}>
                            Upload a document and see how {toolConfig.name} works
                        </p>
                        <a
                            href="/"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                        >
                            Try {toolConfig.name}
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </a>
                    </div>
                </section>
            </LegalPageLayout>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
