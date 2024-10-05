"use client";
import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import WidgetGrid from '@/components/WidgetGrid';
import CommandPalette from '@/components/CommandPalette';
import { Search } from 'lucide-react';

export default function Dashboard() {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className={\`flex h-screen overflow-hidden transition-colors duration-500 \${darkMode ? 'bg-slate-900 text-slate-100' : 'bg-[#f1f5f9] text-slate-900'}\`}>
            
            <Sidebar />

            <main className="flex-1 flex flex-col h-full min-w-0">
                {/* Header */}
                <header className={\`h-20 shrink-0 border-b flex items-center justify-between px-8 transition-colors duration-500 \${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-200 bg-white/50 backdrop-blur-sm'}\`}>
                    <h2 className="text-2xl font-extrabold tracking-tight">Overview</h2>
                    
                    <button 
                        className={\`flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-colors shadow-sm \${
                            darkMode 
                                ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-300' 
                                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-500'
                        }\`}
                    >
                        <Search className="w-4 h-4 opacity-50" />
                        <span className="text-sm font-medium">Search or press</span>
                        <kbd className={\`text-xs font-mono font-bold px-1.5 py-0.5 rounded \${darkMode ? 'bg-slate-700' : 'bg-slate-100'}\`}>⌘K</kbd>
                    </button>
                </header>

                {/* Dashboard Content */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="max-w-6xl mx-auto">
                        <div className="mb-8">
                            <h3 className="text-lg font-bold mb-2">Metrics</h3>
                            <p className={\`text-sm \${darkMode ? 'text-slate-400' : 'text-slate-500'}\`}>
                                Drag and drop widgets to reorder your dashboard.
                            </p>
                        </div>
                        
                        <WidgetGrid />

                        <div className="mt-12 p-8 rounded-3xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 flex flex-col items-center justify-center text-center">
                            <h3 className="text-indigo-900 font-bold mb-2">Try the AI Command Palette</h3>
                            <p className="text-indigo-600/80 text-sm max-w-md">
                                Press <strong className="bg-indigo-100 px-1.5 py-0.5 rounded mx-1">Cmd+K</strong> and type "Export revenue to PDF", "Toggle dark mode", or "Delete my account" to see how the AI safely executes tool calls.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Omnipresent AI Command Palette */}
            <CommandPalette onThemeToggle={() => setDarkMode(!darkMode)} />
        </div>
    );
}
