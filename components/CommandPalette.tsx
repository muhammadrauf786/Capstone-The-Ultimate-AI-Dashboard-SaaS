"use client";
import React, { useState, useEffect } from 'react';
import { Command } from 'cmdk';
import { Bot, FileText, Trash2, Moon, Sparkles, Loader2, AlertTriangle } from 'lucide-react';

interface CommandPaletteProps {
    onThemeToggle: () => void;
}

export default function CommandPalette({ onThemeToggle }: CommandPaletteProps) {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    
    // Danger Modal State
    const [showConfirm, setShowConfirm] = useState(false);

    // Toggle cmd+k
    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };
        document.addEventListener('keydown', down);
        return () => document.removeEventListener('keydown', down);
    }, []);

    const executeAction = (actionStr: string) => {
        if (actionStr === "EXPORT_REPORT") {
            alert("Success! PDF Report Generated and downloaded.");
        } else if (actionStr === "TOGGLE_THEME") {
            onThemeToggle();
        } else if (actionStr === "DELETE_DATA") {
            // Safety First: Intercept destructive actions
            setShowConfirm(true);
        } else {
            alert("I'm not sure how to do that yet.");
        }
        setOpen(false);
        setInput("");
    };

    const handleAISubmit = async () => {
        if (!input.trim()) return;
        setLoading(true);
        
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: input }),
            });
            const data = await res.json();
            
            if (data.action) {
                executeAction(data.action);
            }
        } catch (error) {
            alert("Failed to communicate with AI.");
        }
        setLoading(false);
    };

    return (
        <>
            {/* The CMD+K Modal */}
            {open && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-start justify-center pt-[20vh] px-4">
                    <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
                        <Command className="flex flex-col h-full w-full" shouldFilter={false}>
                            <div className="flex items-center px-4 border-b border-slate-100">
                                <Bot className="w-5 h-5 text-indigo-500 shrink-0" />
                                <Command.Input 
                                    autoFocus
                                    value={input}
                                    onValueChange={setInput}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') handleAISubmit();
                                        if (e.key === 'Escape') setOpen(false);
                                    }}
                                    placeholder="Ask AI to do something... (e.g. 'export my revenue')" 
                                    className="flex-1 px-4 py-4 focus:outline-none text-slate-700 font-medium bg-transparent"
                                />
                                {loading && <Loader2 className="w-5 h-5 text-slate-400 animate-spin shrink-0" />}
                            </div>

                            <Command.List className="max-h-[300px] overflow-y-auto p-2 text-sm text-slate-600 custom-scrollbar">
                                <Command.Empty className="p-4 text-center text-slate-500">
                                    Press Enter to ask AI to interpret your command.
                                </Command.Empty>
                                
                                {!input && (
                                    <Command.Group heading="Suggested Actions" className="px-2 py-1 text-xs font-bold text-slate-400 uppercase tracking-wider">
                                        <Command.Item 
                                            onSelect={() => executeAction("EXPORT_REPORT")}
                                            className="flex items-center gap-3 px-3 py-3 mt-1 rounded-xl cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                                        >
                                            <FileText className="w-4 h-4 text-slate-400" /> Export Revenue Report
                                        </Command.Item>
                                        <Command.Item 
                                            onSelect={() => executeAction("TOGGLE_THEME")}
                                            className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer hover:bg-slate-100 hover:text-slate-900 transition-colors"
                                        >
                                            <Moon className="w-4 h-4 text-slate-400" /> Toggle Dark Theme
                                        </Command.Item>
                                        <Command.Item 
                                            onSelect={() => executeAction("DELETE_DATA")}
                                            className="flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer hover:bg-rose-50 text-rose-600 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" /> Delete Account Data
                                        </Command.Item>
                                    </Command.Group>
                                )}
                            </Command.List>
                        </Command>
                    </div>
                </div>
            )}

            {/* Safety Confirmation Modal */}
            {showConfirm && (
                <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center px-4">
                    <div className="bg-white max-w-md rounded-3xl p-8 shadow-2xl border border-rose-100">
                        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                            <AlertTriangle className="w-8 h-8" />
                        </div>
                        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Destructive Action</h2>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            The AI attempted to execute a DELETE command based on your prompt. Are you absolutely sure you want to proceed? This cannot be undone.
                        </p>
                        <div className="flex gap-4">
                            <button 
                                onClick={() => setShowConfirm(false)}
                                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => { alert("Data deleted."); setShowConfirm(false); }}
                                className="flex-1 py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-rose-600/20"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
