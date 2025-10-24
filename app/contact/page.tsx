"use client";

import { Mail, Bug, Wrench, Handshake, Sparkles, MessageSquare } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG, LEGAL_PAGES } from "@/lib/constants";
import { useEmailCopy } from "@/lib/utils/emailCopy";
import Toast from "@/app/components/Toast";

export default function Contact() {
    const { copyEmail, showToast, toastMessage } = useEmailCopy();

    return (
        <>
            <div className="min-h-screen py-16 md:py-24 relative overflow-hidden">
                {/* Animated Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30"></div>

                {/* Floating Orbs */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Header Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200/50 shadow-lg">
                            <Mail className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Get In Touch
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent leading-tight">
                            Contact {SITE_CONFIG.name}
                        </h1>

                        <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-600">
                            Have a question, suggestion, or want to report an issue? We'd love to hear from you.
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
                                        console.log("Email button clicked, copying:", SITE_CONFIG.email);
                                        copyEmail(SITE_CONFIG.email);
                                    }}
                                    className="group inline-flex items-center gap-3 text-2xl md:text-3xl font-bold text-white transition-all cursor-pointer px-6 py-3 rounded-2xl hover:bg-white/20 backdrop-blur-sm"
                                >
                                    <Mail className="w-7 h-7 group-hover:scale-110 transition-transform" />
                                    {SITE_CONFIG.email}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Contact Options Grid */}
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent">
                            How Can We Help?
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Bug Report */}
                            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-500/0 to-orange-500/0 group-hover:from-red-500/10 group-hover:to-orange-500/10 transition-all duration-500"></div>

                                <div className="relative flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500">
                                        <Bug className="w-8 h-8 text-white" strokeWidth={2.5} />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 text-gray-900">Report a Bug</h3>
                                    <p className="mb-6 text-gray-600 leading-relaxed">
                                        Found an issue? Help us improve by reporting bugs and technical problems.
                                    </p>

                                    <button
                                        onClick={() => copyEmail(SITE_CONFIG.email)}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        Report Now
                                        <Mail className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Feature Request */}
                            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>

                                <div className="relative flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500">
                                        <Wrench className="w-8 h-8 text-white" strokeWidth={2.5} />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 text-gray-900">Request Feature</h3>
                                    <p className="mb-6 text-gray-600 leading-relaxed">
                                        Have ideas for new features? Share your suggestions to help us grow.
                                    </p>

                                    <button
                                        onClick={() => copyEmail(SITE_CONFIG.email)}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        Share Idea
                                        <Mail className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Partnership */}
                            <div className="group relative p-8 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-green-500/0 to-emerald-500/0 group-hover:from-green-500/10 group-hover:to-emerald-500/10 transition-all duration-500"></div>

                                <div className="relative flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500">
                                        <Handshake className="w-8 h-8 text-white" strokeWidth={2.5} />
                                    </div>

                                    <h3 className="text-xl font-bold mb-3 text-gray-900">Partner With Us</h3>
                                    <p className="mb-6 text-gray-600 leading-relaxed">
                                        Interested in collaboration? Let's discuss partnership opportunities.
                                    </p>

                                    <button
                                        onClick={() => copyEmail(SITE_CONFIG.email)}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        Let's Talk
                                        <Mail className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* General Inquiry Card */}
                    <div className="mb-16">
                        <div className="relative p-10 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl overflow-hidden">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shrink-0">
                                    <MessageSquare className="w-8 h-8 text-white" strokeWidth={2.5} />
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-2xl font-bold mb-2 text-gray-900">General Inquiry</h3>
                                    <p className="text-gray-600 text-lg">
                                        For any other questions or concerns, feel free to reach out. We typically respond within 24 hours.
                                    </p>
                                </div>

                                <button
                                    onClick={() => copyEmail(SITE_CONFIG.email)}
                                    className="shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                                >
                                    <Mail className="w-5 h-5" />
                                    Contact Us
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Footer Links */}
                    <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-100">
                        <p className="text-gray-700 mb-4 font-medium">
                            Learn more about our policies and services
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <Link
                                href={LEGAL_PAGES.privacy}
                                className="text-purple-600 hover:text-purple-700 font-semibold transition-colors hover:underline"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href={LEGAL_PAGES.terms}
                                className="text-purple-600 hover:text-purple-700 font-semibold transition-colors hover:underline"
                            >
                                Terms & Conditions
                            </Link>
                            <Link
                                href={LEGAL_PAGES.disclaimer}
                                className="text-purple-600 hover:text-purple-700 font-semibold transition-colors hover:underline"
                            >
                                Disclaimer
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <Toast message={toastMessage} isVisible={showToast} />
        </>
    );
}
