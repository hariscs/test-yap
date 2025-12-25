"use client";

import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import Link from "next/link";
import { CheckCircle, Shield, Zap, Users } from "lucide-react";
import LegalPageLayout from "@/app/components/LegalPageLayout";
import { COLORS } from "@/lib/constants";

export default function About() {
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <LegalPageLayout>
            {/* Hero Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-6">
                        <span className="font-semibold text-sm" style={{ color: COLORS.accent }}>About {toolConfig.name}</span>
                    </div>

                    {/* Title */}
                    <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            {legalContent.about.introduction}
                        </span>
                    </h1>

                    {/* Mission */}
                    <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" style={{ color: COLORS.textSecondary }}>
                        {legalContent.about.mission}
                    </p>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-display" style={{ color: COLORS.textPrimary }}>
                                What We Do
                            </h2>
                            <p className="text-lg mb-8 leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                {legalContent.about.whatWeDo}
                            </p>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                            >
                                Try it now
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm p-8 sm:p-12 rounded-2xl border border-gray-200 shadow-lg">
                            <h3 className="text-xl font-bold mb-6" style={{ color: COLORS.textPrimary }}>Key Features</h3>
                            <div className="space-y-4">
                                {legalContent.about.features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLORS.accent }} />
                                        <span className="text-base" style={{ color: COLORS.textSecondary }}>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why We Exist Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white/50 to-purple-50/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display" style={{ color: COLORS.textPrimary }}>
                            Why We Built YapPDF.ai
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm p-8 sm:p-12 rounded-2xl border border-gray-200 shadow-lg max-w-4xl mx-auto mb-12">
                        <p className="text-lg leading-relaxed" style={{ color: COLORS.textSecondary }}>
                            {legalContent.about.whyWeExist}
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-lg text-center">
                            <Zap className="w-10 h-10 mx-auto mb-3" style={{ color: COLORS.accent }} />
                            <div className="text-3xl font-bold mb-1" style={{ color: COLORS.textPrimary }}>100%</div>
                            <div className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>Free Forever</div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-lg text-center">
                            <Shield className="w-10 h-10 mx-auto mb-3" style={{ color: COLORS.accent }} />
                            <div className="text-3xl font-bold mb-1" style={{ color: COLORS.textPrimary }}>0</div>
                            <div className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>Data Stored</div>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-lg text-center">
                            <Users className="w-10 h-10 mx-auto mb-3" style={{ color: COLORS.accent }} />
                            <div className="text-3xl font-bold mb-1" style={{ color: COLORS.textPrimary }}>AI</div>
                            <div className="text-sm font-medium" style={{ color: COLORS.textSecondary }}>Powered</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who It's For Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-display" style={{ color: COLORS.textPrimary }}>
                            Who It's For
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {legalContent.about.whoItsFor.map((audience, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                            >
                                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLORS.accent }} />
                                <span className="text-base" style={{ color: COLORS.textSecondary }}>{audience}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Commitment Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50/30 to-blue-50/30">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/80 backdrop-blur-sm p-8 sm:p-12 rounded-2xl border border-gray-200 shadow-lg">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center font-display" style={{ color: COLORS.textPrimary }}>
                            Our Commitment
                        </h2>
                        <p className="text-base sm:text-lg leading-relaxed text-center" style={{ color: COLORS.textSecondary }}>
                            {legalContent.about.commitment}
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-display" style={{ color: COLORS.textPrimary }}>
                        Ready to chat with your PDFs and extract answers in seconds?
                    </h2>
                    <p className="text-lg mb-8" style={{ color: COLORS.textSecondary }}>
                        Upload your PDF now and try YapPDF.ai for free.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    >
                        Try {toolConfig.name}
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </Link>
                </div>
            </section>
        </LegalPageLayout>
    );
}
