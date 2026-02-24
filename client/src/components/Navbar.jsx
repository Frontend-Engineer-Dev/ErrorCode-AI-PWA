import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Flame } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';

export default function Navbar() {
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    const isExplore = location.pathname === '/explore';
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`w-full h-20 bg-white/80 backdrop-blur-xl flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-md border-b border-slate-200/60' : 'shadow-none border-b border-transparent'}`}>
            <div className="flex items-center space-x-10">
                <Link to="/" className="flex items-center text-slate-900 cursor-pointer group">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center font-bold text-sm shadow-[0_4px_15px_rgba(99,102,241,0.3)] group-hover:shadow-[0_8px_25px_rgba(99,102,241,0.4)] transition-all duration-300 mr-3 text-white -rotate-3 group-hover:rotate-0">
                        EC
                    </div>
                    <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">ErrorCode</span>
                </Link>

                <div className="hidden md:flex space-x-2">
                    <Link to="/explore" className={`px-5 py-2.5 text-sm transition-all ${isExplore ? 'font-bold text-indigo-700 bg-indigo-50/80 rounded-xl shadow-sm border border-indigo-100/50' : 'font-medium text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50'}`}>Explore</Link>
                    <Link to="/" className={`px-5 py-2.5 text-sm transition-all ${isHome ? 'font-bold text-indigo-700 bg-indigo-50/80 rounded-xl shadow-sm border border-indigo-100/50' : 'font-medium text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50'}`}>Problems</Link>
                    <a href="#" className="px-5 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all">Contest</a>
                    <a href="#" className="px-5 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-50 transition-all">Discuss</a>
                </div>
            </div>

            <div className="flex items-center space-x-5">
                <div className="hidden sm:flex items-center bg-slate-100/70 border border-slate-200/80 rounded-2xl px-4 py-2.5 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-400 transition-all duration-300 w-72 shadow-inner">
                    <Search size={18} className="text-slate-400 mr-3" />
                    <input
                        type="text"
                        placeholder="Search problems or tags..."
                        className="bg-transparent border-none outline-none text-sm text-slate-800 w-full placeholder-slate-400 font-medium"
                    />
                </div>

                <div className="flex items-center space-x-2 text-sm font-bold bg-orange-50 text-orange-600 px-4 py-2 rounded-2xl border border-orange-200/60 cursor-pointer hover:bg-orange-100 hover:shadow-md hover:shadow-orange-500/10 transition-all">
                    <Flame size={18} className="fill-orange-500" />
                    <span>12 Days</span>
                </div>

                <button className="text-slate-500 hover:text-indigo-600 relative p-2.5 rounded-2xl hover:bg-slate-100 transition-all hover:shadow-sm">
                    <Bell size={22} />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>
                <button className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-fuchsia-500 flex items-center justify-center p-[2px] hover:scale-105 transition-transform cursor-pointer shadow-md shadow-indigo-500/20">
                    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                        <User size={18} className="text-slate-700" />
                    </div>
                </button>
            </div>
        </nav>
    );
}
