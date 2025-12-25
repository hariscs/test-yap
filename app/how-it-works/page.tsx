"use client";

import { Lock, Zap, Sparkles } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import Link from "next/link";
import LegalPageLayout from "@/app/components/LegalPageLayout";
import { COLORS } from "@/lib/constants";

export default function HowItWorks() {
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <LegalPageLayout>
            {/* Header Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-6">
                        <Sparkles className="w-4 h-4" style={{ color: COLORS.accent }} />
                        <span className="text-sm font-bold uppercase tracking-wider" style={{ color: COLORS.accent }}>
                            How IT Works
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            How {toolConfig.name} Works
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: COLORS.textSecondary }}>
                        {legalContent.howItWorks.introduction}
                    </p>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 gap-8">
                        {legalContent.howItWorks.steps.map((step, index) => (
                            <div key={index} className="group relative">
                                <div className="absolute -left-4 top-0 bottom-0 w-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-purple-500 to-blue-500"></div>

                                <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                    <div className="flex items-start gap-6">
                                        <div className="flex-shrink-0">
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-2xl blur-xl opacity-50 bg-gradient-to-br from-purple-500 to-blue-500"></div>
                                                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br from-purple-600 to-blue-600">
                                                    <span className="text-2xl font-bold text-white">{step.number}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold mb-3 font-display" style={{ color: COLORS.textPrimary }}>
                                                {step.title}
                                            </h3>
                                            <p className="text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technical Details Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/30">
                <div className="max-w-5xl mx-auto">
                    <div className="p-8 sm:p-10 rounded-2xl shadow-2xl bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-white mb-4 font-display">Technical Details</h2>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-xl p-6 sm:p-8">
                            <p className="text-lg leading-relaxed text-white/95">
                                {legalContent.howItWorks.technicalDetails}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Security & Limitations Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Security Card */}
                        <div className="h-full p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <Lock className="w-6 h-6" style={{ color: COLORS.accent }} />
                                <h3 className="text-2xl font-bold font-display" style={{ color: COLORS.textPrimary }}>
                                    Security
                                </h3>
                            </div>
                            <div
                                className="text-base leading-relaxed [&_strong]:font-semibold"
                                style={{ color: COLORS.textSecondary }}
                                dangerouslySetInnerHTML={{ __html: legalContent.howItWorks.security }}
                            />
                        </div>

                        {/* Limitations Card */}
                        <div className="h-full p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
                            <div className="flex items-center gap-3 mb-6">
                                <Zap className="w-6 h-6" style={{ color: COLORS.accent }} />
                                <h3 className="text-2xl font-bold font-display" style={{ color: COLORS.textPrimary }}>
                                    Limitations
                                </h3>
                            </div>
                            <div
                                className="text-base leading-relaxed [&_strong]:font-semibold"
                                style={{ color: COLORS.textSecondary }}
                                dangerouslySetInnerHTML={{ __html: legalContent.howItWorks.limitations }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block p-8 sm:p-10 rounded-2xl shadow-2xl bg-gradient-to-r from-purple-600 to-blue-600">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-display">Ready to Get Started?</h2>
                        <p className="text-lg text-white/90 mb-6">
                            Try {toolConfig.name} now and start chatting with your document for free.
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                            style={{ color: COLORS.accent }}
                        >
                            <Sparkles className="w-5 h-5" />
                            Start Now
                        </Link>
                    </div>
                </div>
            </section>
        </LegalPageLayout>
    );
}
