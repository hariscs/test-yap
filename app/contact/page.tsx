"use client";

import { Mail, Bug, Wrench, Handshake, Sparkles, MessageSquare, Users } from "lucide-react";
import Link from "next/link";
import { getToolConfigClient } from "@/lib/toolConfigs";
import { getLegalContent } from "@/lib/legalContent";
import { SITE_CONFIG, LEGAL_PAGES } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import Toast from "@/app/components/Toast";

export default function Contact() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();
    const toolConfig = getToolConfigClient();
    const legalContent = getLegalContent(toolConfig.id);

    return (
        <>
            <div className="min-h-screen pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
                {/* Animated Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30"></div>

                {/* Floating Orbs */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

                <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8 relative z-10">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200/50 shadow-lg">
                            <Mail className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Get In Touch
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent leading-tight">
                            Contact {toolConfig.name}
                        </h1>

                        <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-600">
                            {legalContent.contact.introduction}
                        </p>
                    </div>

                    {/* Main Email Card */}
                    <div className="mb-16">
                        <div className="relative p-10 md:p-12 rounded-3xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 overflow-hidden shadow-2xl">
                            {/* Pattern Overlay */}
                            <div className="absolute inset-0 opacity-10">
                                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                            </div>

                            <div className="relative z-10 text-center">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md mb-6 shadow-lg">
                                    <Mail className="w-10 h-10 text-white" strokeWidth={2.5} />
                                </div>

                                <h2 className="text-3xl font-bold mb-4 text-white">General Contact</h2>

                                <button
                                    onClick={() => {
                                        copyEmail(SITE_CONFIG.email);
                                    }}
                                    className="group inline-flex items-center gap-3 text-2xl md:text-3xl font-bold text-white transition-all cursor-pointer px-6 py-3 rounded-2xl hover:bg-white/20 backdrop-blur-sm"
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

                    {/* Contact Options Grid */}
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent">
                            How Can We Help?
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Supported Issues */}
                            {legalContent.contact.supportedIssues.map((issue, index) => {
                                const icons = [Bug, Wrench, Sparkles, Handshake, MessageSquare, Users];
                                const Icon = icons[index % icons.length];
                                const gradients = [
                                    'from-red-500/0 to-orange-500/0 group-hover:from-red-500/10 group-hover:to-orange-500/10',
                                    'from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10',
                                    'from-green-500/0 to-teal-500/0 group-hover:from-green-500/10 group-hover:to-teal-500/10',
                                    'from-yellow-500/0 to-orange-500/0 group-hover:from-yellow-500/10 group-hover:to-orange-500/10',
                                    'from-pink-500/0 to-purple-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10',
                                    'from-indigo-500/0 to-violet-500/0 group-hover:from-indigo-500/10 group-hover:to-violet-500/10',
                                ];

                                return (
                                    <div key={index} className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                                        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${gradients[index % gradients.length]} transition-all duration-500`}></div>

                                        <div className="relative flex flex-col items-center text-center">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                                <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                                            </div>

                                            <p className="text-gray-800 font-semibold leading-relaxed">
                                                {issue}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Footer Info */}
                    <div className="text-center text-gray-600 space-y-4">
                        <p className="text-lg">
                            By reaching out, you agree to our{' '}
                            <Link href={LEGAL_PAGES.privacy} className="text-purple-600 hover:text-purple-700 underline font-semibold">
                                Privacy Policy
                            </Link>
                            {' '}and{' '}
                            <Link href={LEGAL_PAGES.terms} className="text-purple-600 hover:text-purple-700 underline font-semibold">
                                Terms of Service
                            </Link>
                            .
                        </p>
                    </div>
                </div>
            </div>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
