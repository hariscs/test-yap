"use client";

import { Lock, Zap, Sparkles, Upload, Brain, MessageSquare, ArrowRight } from "lucide-react";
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

            {/* Workflow Steps Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Workflow Container */}
                    <div className="relative">
                        {/* Connection Line - Desktop */}
                        <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-200 via-blue-200 to-indigo-200" style={{ top: '80px' }}></div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
                            {/* Step 1: Upload */}
                            <div className="relative flex flex-col items-center text-center">
                                {/* Icon Circle */}
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-xl">
                                        <Upload className="w-14 h-14 text-white" strokeWidth={1.5} />
                                    </div>
                                    {/* Step Number */}
                                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white border-4 border-purple-500 flex items-center justify-center">
                                        <span className="text-purple-600 font-bold text-lg">1</span>
                                    </div>
                                </div>

                                {/* Arrow - Mobile/Tablet */}
                                <div className="lg:hidden my-4">
                                    <ArrowRight className="w-8 h-8 text-gray-300 rotate-90" strokeWidth={2} />
                                </div>

                                {/* Content Card */}
                                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.textPrimary }}>
                                        Upload Your PDF
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                        {legalContent.howItWorks.steps[0].description}
                                    </p>
                                </div>
                            </div>

                            {/* Step 2: AI Analysis */}
                            <div className="relative flex flex-col items-center text-center">
                                {/* Icon Circle */}
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-xl">
                                        <Brain className="w-14 h-14 text-white" strokeWidth={1.5} />
                                    </div>
                                    {/* Step Number */}
                                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center">
                                        <span className="text-blue-600 font-bold text-lg">2</span>
                                    </div>
                                </div>

                                {/* Arrow - Mobile/Tablet */}
                                <div className="lg:hidden my-4">
                                    <ArrowRight className="w-8 h-8 text-gray-300 rotate-90" strokeWidth={2} />
                                </div>

                                {/* Content Card */}
                                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.textPrimary }}>
                                        AI Analyzes Your PDF
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                        {legalContent.howItWorks.steps[1].description}
                                    </p>
                                </div>
                            </div>

                            {/* Step 3: Chat */}
                            <div className="relative flex flex-col items-center text-center">
                                {/* Icon Circle */}
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-xl">
                                        <MessageSquare className="w-14 h-14 text-white" strokeWidth={1.5} />
                                    </div>
                                    {/* Step Number */}
                                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white border-4 border-indigo-500 flex items-center justify-center">
                                        <span className="text-indigo-600 font-bold text-lg">3</span>
                                    </div>
                                </div>

                                {/* Content Card */}
                                <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <h3 className="text-xl font-bold mb-2" style={{ color: COLORS.textPrimary }}>
                                        Chat With Your PDF
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: COLORS.textSecondary }}>
                                        {legalContent.howItWorks.steps[2].description}
                                    </p>
                                </div>
                            </div>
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
                            <ul
        className="list-disc space-y-2 pl-5 text-base"
        style={{ color: COLORS.textSecondary }}
      >
        {legalContent.howItWorks.security.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
                        </div>

                        <div className="h-full p-8 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-6 h-6" style={{ color: COLORS.accent }} />
        <h3
          className="text-2xl font-bold font-display"
          style={{ color: COLORS.textPrimary }}
        >
          Limitations
        </h3>
      </div>

      <ul
        className="list-disc space-y-2 pl-5 text-base"
        style={{ color: COLORS.textSecondary }}
      >
        {legalContent.howItWorks.limitations.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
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
