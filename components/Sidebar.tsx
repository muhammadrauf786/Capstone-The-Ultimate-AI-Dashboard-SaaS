import { LayoutDashboard, Users, CreditCard, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
    return (
        <aside className="w-64 bg-slate-900 text-slate-300 h-full flex flex-col hidden md:flex shrink-0">
            <div className="p-6 border-b border-slate-800">
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white">
                        <LayoutDashboard className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-white text-lg tracking-tight">SaaSBase</span>
                </Link>
            </div>
            
            <nav className="flex-1 p-4 flex flex-col gap-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-500/10 text-indigo-400 font-bold">
                    <LayoutDashboard className="w-5 h-5" /> Dashboard
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                    <Users className="w-5 h-5" /> Customers
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                    <CreditCard className="w-5 h-5" /> Billing (Stripe)
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition-colors">
                    <Settings className="w-5 h-5" /> Settings
                </a>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/50 rounded-xl mb-4">
                    <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">Demo User</p>
                        <p className="text-xs text-slate-500 truncate">Pro Plan</p>
                    </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-slate-500 hover:text-white transition-colors">
                    <LogOut className="w-4 h-4" /> Sign Out
                </button>
            </div>
        </aside>
    );
}
