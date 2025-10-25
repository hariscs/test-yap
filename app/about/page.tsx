"use client";

import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import Link from "next/link";
import { ArrowRight, CheckCircle, Shield, Zap } from "lucide-react";

export default function About() {
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                <div className="max-w-4xl mx-auto text-center relative">
                    <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-6">
                        About {toolConfig.name}
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 font-display leading-tight">
                        {legalContent.about.introduction}
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        {legalContent.about.mission}
                    </p>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-display">
                                What We Do
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mb-8">
                                {legalContent.about.whatWeDo}
                            </p>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all group"
                            >
                                Try it now
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-12 rounded-2xl">
                            <div className="space-y-4">
                                {legalContent.about.features.slice(0, 4).map((feature, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why We Exist Section */}
            <section className="py-20 px-6 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="order-2 md:order-1 bg-white p-12 rounded-2xl shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">Our Mission</h3>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {legalContent.about.whyWeExist}
                            </p>
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-4xl font-bold text-gray-900 mb-6 font-display">
                                Why We Built This
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                We believe everyone should have access to powerful AI tools without breaking the bank. That's why we created a completely free, privacy-focused solution.
                            </p>
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="p-6 bg-white rounded-xl shadow-sm">
                                    <Zap className="w-8 h-8 text-purple-600 mb-3" />
                                    <div className="text-2xl font-bold text-gray-900">100%</div>
                                    <div className="text-sm text-gray-600">Free Forever</div>
                                </div>
                                <div className="p-6 bg-white rounded-xl shadow-sm">
                                    <Shield className="w-8 h-8 text-purple-600 mb-3" />
                                    <div className="text-2xl font-bold text-gray-900">0</div>
                                    <div className="text-sm text-gray-600">Data Stored</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who It's For Section */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4 font-display">
                            Who It's For
                        </h2>
                        <p className="text-xl text-gray-600">
                            Built for everyone who works with PDF documents
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {legalContent.about.whoItsFor.map((audience, index) => (
                            <div
                                key={index}
                                className="p-6 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors group"
                            >
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
                                    <CheckCircle className="w-6 h-6 text-purple-600" />
                                </div>
                                <p className="text-gray-700 font-medium leading-relaxed">
                                    {audience}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Commitment Section */}
            <section className="py-20 px-6 bg-gray-900">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-white mb-6 font-display">
                        Our Commitment
                    </h2>
                    <p className="text-xl text-gray-300 leading-relaxed mb-12">
                        {legalContent.about.commitment}
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-lg"
                    >
                        Start Using {toolConfig.name}
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
