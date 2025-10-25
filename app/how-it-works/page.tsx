"use client";

import { Upload, Brain, Lock, Zap, Sparkles, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";
import { useState } from "react";

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
    Lock,
    Zap,
    Sparkles,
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
    const faqs = [
        {
            question: "How does YapPDF.ai work?",
            answer: "YapPDF.ai uses advanced AI models to read and understand your PDF documents. When you upload a PDF, our AI analyzes the content and creates a conversational interface where you can ask questions and get instant, accurate answers about your document."
        },
        {
            question: "Is my PDF file secure?",
            answer: "Your PDF is processed securely through our AI service. While the content is temporarily analyzed to enable chat functionality, we do not permanently store your files. Sessions and document data are automatically deleted after your session ends."
        },
        {
            question: "What types of questions can I ask?",
            answer: "You can ask anything about your document! Summarize sections, extract specific information, explain complex terms, find key points, compare data, or get insights. The AI understands context and provides human-like, conversational responses."
        },
        {
            question: "How accurate are the AI responses?",
            answer: "Our AI is highly accurate but not perfect. It provides responses based on the content in your PDF. Always verify critical information independently, especially for legal, medical, or financial documents."
        },
        {
            question: "Do I need to create an account?",
            answer: "Currently, you can use YapPDF.ai without an account for basic features. For advanced features like conversation history and document management, you may sign in with Google."
        },
        {
            question: "What file size limits are there?",
            answer: "You can upload PDF files up to 50MB. The AI works best with text-based PDFs. Scanned documents may have limited functionality depending on text quality."
        },
        {
            question: "What types of PDFs work best?",
            answer: "YapPDF.ai works with any text-based PDF: contracts, research papers, invoices, resumes, reports, manuals, and more. The AI can understand tables, lists, and structured content."
        },
        {
            question: "Can I chat with multiple PDFs at once?",
            answer: "Currently, you can chat with one PDF at a time. Upload a new document to start a fresh conversation. Multi-document chat may be available in future updates."
        },
        {
            question: "Is this service free?",
            answer: "YapPDF.ai offers free access with usage limits. For unlimited conversations and advanced features, premium plans may be available. Check our pricing page for details."
        }
    ];

    return (
        <div className="min-h-screen pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30"></div>

            {/* Floating Orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <div className="max-w-5xl mx-auto px-6 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 bg-gradient-to-r from-purple-100 to-blue-100 border border-purple-200/50 shadow-lg">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            AI-Powered Intelligence
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent leading-tight">
                        How {SITE_CONFIG.name} Works
                    </h1>

                    <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-gray-600">
                        Chat with your PDF documents using AI. Upload any PDF and get instant, intelligent answers to all your questions.
                    </p>
                </div>

                {/* Steps */}
                <div className="space-y-6 mb-24">
                    {/* Step 1 */}
                    <div className="group relative p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                        {/* Gradient Border on Hover */}
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/0 via-blue-500/0 to-cyan-500/0 group-hover:from-purple-500/20 group-hover:via-blue-500/20 group-hover:to-cyan-500/20 transition-all duration-500"></div>

                        <div className="relative flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                                <Upload className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4">
                                    <span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">STEP 01</span>
                                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Upload Your PDF</h2>
                                </div>
                                <p className="text-lg leading-relaxed text-gray-600">
                                    Click the upload button or drag and drop your PDF file. Your PDF is securely processed by our AI to understand the content and enable intelligent conversations.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="group relative p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 via-cyan-500/0 to-purple-500/0 group-hover:from-blue-500/20 group-hover:via-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-500"></div>

                        <div className="relative flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                                <Brain className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4">
                                    <span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">STEP 02</span>
                                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent flex items-center gap-3">
                                        AI Analyzes Your Document
                                        <Sparkles className="w-7 h-7 text-blue-500 animate-pulse" />
                                    </h2>
                                </div>
                                <p className="text-lg leading-relaxed text-gray-600">
                                    Our advanced AI reads and understands your entire document. It analyzes the text, tables, structure, and context to create an intelligent knowledge base ready for your questions.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="group relative p-8 md:p-10 rounded-3xl bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-cyan-500/20 group-hover:via-purple-500/20 group-hover:to-pink-500/20 transition-all duration-500"></div>

                        <div className="relative flex flex-col md:flex-row gap-6 items-start">
                            <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                                <Sparkles className="w-10 h-10 text-white" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-4">
                                    <span className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">STEP 03</span>
                                    <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Ask Your Questions</h2>
                                </div>
                                <p className="text-lg leading-relaxed text-gray-600">
                                    Start chatting! Ask questions about your document, request summaries, extract information, explain complex sections, or get insights. The AI provides instant, accurate, conversational responses.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Choose Section */}
                <div className="relative p-10 md:p-16 rounded-3xl mb-24 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 overflow-hidden shadow-2xl">
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
                            Why Choose {SITE_CONFIG.name}?
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {Object.values(SITE_CONFIG.features).map((feature, index) => {
                                const IconComponent = iconMap[feature.icon];
                                return (
                                    <div key={index} className="group text-center p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300">
                                        <div className="flex justify-center mb-6">
                                            <div className="p-5 rounded-2xl bg-white/20 group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300 shadow-lg">
                                                {IconComponent && <IconComponent className="w-12 h-12 text-white" strokeWidth={2.5} />}
                                            </div>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-4 text-white">
                                            {feature.title}
                                        </h3>
                                        <p className="leading-relaxed text-white/90 text-lg">
                                            {feature.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mb-24">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 bg-clip-text text-transparent">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-lg text-gray-600">Everything you need to know about YapPDF.ai</p>
                    </div>
                    <div className="space-y-3 max-w-4xl mx-auto">
                        {faqs.map((faq, index) => (
                            <FAQItem key={index} question={faq.question} answer={faq.answer} />
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                    <Link
                        href="/"
                        className="group relative inline-flex items-center gap-3 px-12 py-5 rounded-2xl font-bold text-xl text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 overflow-hidden"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-purple-700 via-blue-700 to-cyan-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative flex items-center gap-2">
                            <Sparkles className="w-6 h-6" />
                            Start Chatting with Your PDFs
                            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                        </span>
                    </Link>
                    <p className="mt-6 text-gray-500 text-sm">No credit card required • Free to start</p>
                </div>
            </div>
        </div>
    );
}
