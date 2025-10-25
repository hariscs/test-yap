"use client";

import { Upload, Brain, Lock, Zap, Sparkles, ChevronDown, CheckCircle2 } from "lucide-react";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";
import { useState } from "react";

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
    Lock,
    Zap,
    Sparkles,
    Upload,
    Brain,
    CheckCircle2,
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`group rounded-2xl overflow-hidden transition-all duration-300 bg-white/80 backdrop-blur-sm border ${
                isOpen ? 'border-purple-300 shadow-lg' : 'border-gray-200/50 hover:border-purple-200'
            }`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full p-6 flex items-center justify-between text-left transition-all duration-300 ${
                    isOpen ? 'bg-gradient-to-r from-purple-50 to-blue-50' : 'hover:bg-gray-50/50'
                }`}
            >
                <h3 className="text-lg font-bold pr-4 text-gray-900">
                    {question}
                </h3>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'bg-gradient-to-r from-purple-500 to-blue-500' : 'bg-gray-200 group-hover:bg-gray-300'
                }`}>
                    <ChevronDown
                        className={`w-4 h-4 flex-shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-white' : 'text-gray-600'
                        }`}
                    />
                </div>
            </button>
            {isOpen && (
                <div className="px-6 pb-6 pt-2 animate-fade-in">
                    <p className="leading-relaxed text-gray-600 text-base">
                        {answer}
                    </p>
                </div>
            )}
        </div>
    );
};

export default function HowItWorks() {
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <div className="min-h-screen pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30"></div>

            {/* Floating Orbs */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <div className="max-w-6xl mx-auto px-6 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200/50 shadow-lg">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            How It Works
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent leading-tight">
                        How {toolConfig.name} Works
                    </h1>

                    <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-600">
                        {legalContent.howItWorks.introduction}
                    </p>
                </div>

                {/* Steps Section */}
                <div className="mb-20">
                    <div className="grid grid-cols-1 gap-8">
                        {legalContent.howItWorks.steps.map((step, index) => (
                            <div key={index} className="group relative">
                                <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                                    <div className="flex items-start gap-6">
                                        <div className="flex-shrink-0">
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl blur-xl opacity-50"></div>
                                                <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                                                    <span className="text-2xl font-bold text-white">{step.number}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                                                {step.title}
                                            </h3>
                                            <p className="text-lg leading-relaxed text-gray-600">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Technical Details Section */}
                <div className="mb-20">
                    <div className="p-10 rounded-3xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 shadow-2xl">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-white mb-4">Technical Details</h2>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8">
                            <p className="text-lg leading-relaxed text-white/95">
                                {legalContent.howItWorks.technicalDetails}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Security & Limitations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {/* Security */}
                    <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-lg">
                                <Lock className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Security</h3>
                        </div>
                        <p className="text-lg leading-relaxed text-gray-600">
                            {legalContent.howItWorks.security}
                        </p>
                    </div>

                    {/* Limitations */}
                    <div className="p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Limitations</h3>
                        </div>
                        <p className="text-lg leading-relaxed text-gray-600">
                            {legalContent.howItWorks.limitations}
                        </p>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-purple-500 to-blue-500 shadow-2xl">
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
                        <p className="text-lg text-white/90 mb-6">
                            Try {toolConfig.name} now and experience AI-powered PDF analysis
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            <Sparkles className="w-5 h-5" />
                            Start Now
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
