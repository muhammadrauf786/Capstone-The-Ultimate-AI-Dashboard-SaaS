import Link from 'next/link';
import { ArrowRight, BarChart3, Bot, Zap } from 'lucide-react';

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-slate-50 font-sans flex flex-col items-center justify-center p-4">
            <div className="max-w-4xl text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-600/30 mb-8 transform -rotate-3">
                    <BarChart3 className="w-10 h-10" />
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
                    The Ultimate <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">AI-Powered SaaS</span>
                </h1>
                
                <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                    A monolithic React application featuring drag-and-drop analytics, Drizzle ORM schema modeling, and an omnipresent AI Command Palette.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link 
                        href="/dashboard" 
                        className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-xl shadow-slate-900/10"
                    >
                        Enter Dashboard <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-4">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-left">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
                        <Bot className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Cmd+K Intelligence</h3>
                    <p className="text-slate-500 leading-relaxed">Control your entire workspace using natural language via the AI Command Palette.</p>
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-left">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                        <BarChart3 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">dnd-kit Layouts</h3>
                    <p className="text-slate-500 leading-relaxed">Highly interactive drag-and-drop interfaces for personalized widget organization.</p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 text-left">
                    <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-6">
                        <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Next.js 14</h3>
                    <p className="text-slate-500 leading-relaxed">Built on the bleeding edge App Router with mock Drizzle DB interactions.</p>
                </div>
            </div>
        </main>
    );
}
