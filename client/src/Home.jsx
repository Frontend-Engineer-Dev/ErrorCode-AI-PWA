import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { ChevronDown, CheckCircle2, PlayCircle, Zap, TrendingUp, BookOpen, Code2, Award, ChevronRight } from 'lucide-react';

export default function Home() {
    const [hoveredRow, setHoveredRow] = useState(null);

    const problems = [
        { id: 1, title: "Two Sum", difficulty: "Easy", acceptance: "52.3%", status: "solved", tags: ["Array", "Hash Table"] },
        { id: 2, title: "Add Two Numbers", difficulty: "Medium", acceptance: "41.6%", status: "solved", tags: ["Linked List", "Math"] },
        { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", acceptance: "34.3%", status: "", tags: ["Hash Table", "String"] },
        { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", acceptance: "39.1%", status: "", tags: ["Array", "Binary Search"] },
        { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", acceptance: "33.4%", status: "attempted", tags: ["String", "DP"] },
        { id: 10, title: "Regular Expression Matching", difficulty: "Hard", acceptance: "28.1%", status: "", tags: ["String", "DP"] },
        { id: 11, title: "Container With Most Water", difficulty: "Medium", acceptance: "54.6%", status: "solved", tags: ["Array", "Two Pointers"] },
        { id: 15, title: "3Sum", difficulty: "Medium", acceptance: "34.1%", status: "", tags: ["Array", "Two Pointers"] },
        { id: 20, title: "Valid Parentheses", difficulty: "Easy", acceptance: "40.3%", status: "solved", tags: ["String", "Stack"] },
        { id: 21, title: "Merge Two Sorted Lists", difficulty: "Easy", acceptance: "63.6%", status: "", tags: ["Linked List", "Recursion"] },
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col selection:bg-indigo-500/30">
            <Navbar />

            <main className="flex-1 max-w-[1440px] w-full mx-auto p-6 lg:p-10 grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-10">
                {/* Left Column - Main Content */}
                <div className="flex flex-col space-y-8">
                    {/* Hero Section Card */}
                    <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/60 p-10 flex flex-col sm:flex-row items-center justify-between group shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-violet-50/50"></div>
                        <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>
                        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-fuchsia-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-700"></div>

                        <div className="relative z-10 space-y-5 max-w-xl">
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight">
                                Continue your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600">journey</span>
                            </h1>
                            <p className="text-slate-500 text-base sm:text-lg leading-relaxed font-medium">
                                You're doing great! You are on a 12-day streak. Keep your momentum going and tackle the next challenge.
                            </p>
                            <div className="pt-4">
                                <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-bold text-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/30 transition-all duration-300 flex items-center">
                                    <Code2 size={18} className="mr-2" />
                                    Resume Practice
                                </button>
                            </div>
                        </div>
                        <div className="hidden sm:flex relative z-10 items-center justify-center p-8 bg-white/60 rounded-3xl border border-white backdrop-blur-xl mt-6 sm:mt-0 shadow-xl shadow-slate-200/50 group-hover:scale-105 transition-transform duration-500">
                            <div className="text-center">
                                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-violet-600 mb-2 drop-shadow-sm">
                                    42%
                                </div>
                                <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">
                                    Top 150 Progress
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end space-y-4 sm:space-y-0 relative z-20 pt-4">
                        <div className="flex space-x-4">
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group">
                                <BookOpen size={18} className="mr-2.5 text-indigo-500 group-hover:scale-110 transition-transform" />
                                Lists <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group">
                                <Zap size={18} className="mr-2.5 text-yellow-500 group-hover:scale-110 transition-transform" />
                                Difficulty <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group hidden min-[500px]:flex">
                                <CheckCircle2 size={18} className="mr-2.5 text-teal-500 group-hover:scale-110 transition-transform" />
                                Status <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                        </div>
                        <div className="text-sm text-slate-500 font-medium bg-white px-5 py-2.5 rounded-2xl border border-slate-200/60 shadow-sm">
                            <span className="text-slate-800 font-black text-base mr-1">3,241</span> Problems Available
                        </div>
                    </div>

                    {/* Enhanced Table Card */}
                    <div className="bg-white border border-slate-200/60 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase tracking-widest bg-slate-50/50">
                                        <th className="py-5 px-6 font-bold w-20 text-center">Status</th>
                                        <th className="py-5 px-6 font-bold">Title</th>
                                        <th className="py-5 px-6 font-bold hidden md:table-cell">Tags</th>
                                        <th className="py-5 px-6 font-bold w-28 text-center">Acceptance</th>
                                        <th className="py-5 px-6 font-bold w-28 text-center">Difficulty</th>
                                        <th className="py-5 px-6 font-bold w-24 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm divide-y divide-slate-50">
                                    {problems.map((problem) => (
                                        <tr
                                            key={problem.id}
                                            className="group hover:bg-indigo-50/30 transition-colors relative"
                                            onMouseEnter={() => setHoveredRow(problem.id)}
                                            onMouseLeave={() => setHoveredRow(null)}
                                        >
                                            <td className="py-5 px-6 text-center">
                                                {problem.status === 'solved' && <CheckCircle2 size={20} className="text-teal-500 mx-auto drop-shadow-sm" />}
                                                {problem.status === 'attempted' && <div className="w-3 h-3 rounded-full bg-amber-500 mx-auto shadow-[0_0_10px_rgba(245,158,11,0.4)]"></div>}
                                                {!problem.status && <div className="w-2 h-2 rounded-full bg-slate-200 mx-auto"></div>}
                                            </td>
                                            <td className="py-5 px-6">
                                                <div className="font-bold text-slate-700 group-hover:text-indigo-600 transition-colors cursor-pointer flex items-center text-[15px]">
                                                    <span className="text-slate-400 mr-3 font-medium">{problem.id}.</span>
                                                    {problem.title}
                                                </div>
                                            </td>
                                            <td className="py-5 px-6 hidden md:table-cell">
                                                <div className="flex flex-wrap gap-2">
                                                    {problem.tags.map(tag => (
                                                        <span key={tag} className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 border border-slate-200/50 group-hover:border-slate-300 transition-colors">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="py-5 px-6 text-slate-500 font-mono text-xs font-bold text-center bg-slate-50/30 group-hover:bg-transparent">{problem.acceptance}</td>
                                            <td className="py-5 px-6 text-center">
                                                <span className={`
                                                    text-[11px] font-black tracking-widest uppercase px-3 py-1.5 rounded-xl
                                                    ${problem.difficulty === 'Easy' ? 'text-teal-700 bg-teal-50 border border-teal-100/50' : ''}
                                                    ${problem.difficulty === 'Medium' ? 'text-amber-700 bg-amber-50 border border-amber-100/50' : ''}
                                                    ${problem.difficulty === 'Hard' ? 'text-rose-700 bg-rose-50 border border-rose-100/50' : ''}
                                                `}>
                                                    {problem.difficulty}
                                                </span>
                                            </td>
                                            <td className="py-5 px-6 text-center">
                                                <button className={`
                                                    p-2.5 rounded-2xl transition-all duration-300 flex items-center justify-center mx-auto
                                                    ${hoveredRow === problem.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-110' : 'bg-slate-100 text-slate-400 hover:text-indigo-600'}
                                                `}>
                                                    <PlayCircle size={20} className={hoveredRow === problem.id ? "fill-indigo-700/50" : ""} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="border-t border-slate-100 p-5 flex items-center justify-center space-x-2 bg-slate-50/30">
                            <button className="px-4 py-2 rounded-xl text-slate-400 font-bold hover:text-slate-700 hover:bg-slate-100 transition-all text-sm disabled:opacity-50" disabled>Previous</button>
                            <button className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-sm shadow-lg shadow-indigo-500/30 flex items-center justify-center hover:-translate-y-0.5 transition-transform">1</button>
                            <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">2</button>
                            <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">3</button>
                            <span className="text-slate-300 px-1 font-bold">...</span>
                            <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">325</button>
                            <button className="px-4 py-2 rounded-xl text-slate-600 font-bold hover:text-indigo-600 hover:bg-indigo-50 transition-all text-sm flex items-center group">Next <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" /></button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Dashboard Tools */}
                <div className="hidden xl:flex flex-col space-y-8">
                    {/* Stats Card */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50/50 rounded-full mix-blend-multiply filter blur-[40px] group-hover:bg-indigo-100/50 transition-all duration-500"></div>
                        <h3 className="text-slate-800 font-extrabold text-xl mb-8 flex items-center relative z-10">
                            <div className="p-2 bg-indigo-50 text-indigo-500 rounded-xl mr-3">
                                <Award size={22} />
                            </div>
                            Your Statistics
                        </h3>

                        <div className="flex items-center justify-between mb-2 relative z-10">
                            <div className="relative w-32 h-32 flex items-center justify-center drop-shadow-sm">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="56" fill="none" className="stroke-slate-100" strokeWidth="12" />
                                    <circle cx="64" cy="64" r="56" fill="none" className="stroke-indigo-500 stroke-[12px] drop-shadow-[0_4px_10px_rgba(99,102,241,0.3)]" strokeDasharray="351.8" strokeDashoffset="200" strokeLinecap="round" />
                                </svg>
                                <div className="absolute flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black text-slate-800">387</span>
                                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Solved</span>
                                </div>
                            </div>
                            <div className="flex-1 ml-8 space-y-6">
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-teal-600">Easy</span>
                                        <span className="text-slate-800">142<span className="text-slate-400 font-medium ml-1">/800</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-teal-500 h-full rounded-full shadow-[0_0_10px_rgba(45,212,191,0.3)]" style={{ width: '45%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-amber-500">Med</span>
                                        <span className="text-slate-800">210<span className="text-slate-400 font-medium ml-1">/1700</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-amber-400 h-full rounded-full shadow-[0_0_10px_rgba(251,191,36,0.3)]" style={{ width: '25%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-rose-500">Hard</span>
                                        <span className="text-slate-800">35<span className="text-slate-400 font-medium ml-1">/740</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-rose-500 h-full rounded-full shadow-[0_0_10px_rgba(244,63,94,0.3)]" style={{ width: '8%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Study Plans Card */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-slate-800 font-extrabold text-xl flex items-center">
                                <TrendingUp className="mr-3 text-fuchsia-500" size={22} />
                                Study Plans
                            </h3>
                            <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl hover:bg-indigo-100 cursor-pointer transition-colors">See All</span>
                        </div>

                        <div className="space-y-4">
                            {[
                                { title: 'Top Interview 150', desc: 'Must-do List for Interview Prep', icon: '🔥', from: 'from-orange-400', to: 'to-rose-500' },
                                { title: 'LeetCode 75', desc: 'Ace Coding Interview with 75 Qs', icon: '🚀', from: 'from-indigo-400', to: 'to-cyan-500' },
                                { title: 'SQL 50', desc: 'Crack SQL Interview in 50 Qs', icon: '📊', from: 'from-emerald-400', to: 'to-teal-500' }
                            ].map((plan, i) => (
                                <div key={i} className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50 p-4 cursor-pointer hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300">
                                    <div className="flex items-center relative z-10">
                                        <div>
                                            <h4 className="text-[15px] font-bold text-slate-800 mb-1">{plan.title}</h4>
                                            <p className="text-[13px] text-slate-500 font-medium">{plan.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Trending Tags Card */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                        <h3 className="text-slate-800 font-extrabold text-xl mb-6 flex items-center">
                            Trending Tags
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                            {['Array', 'Dynamic Programming', 'Math', 'Hash Table', 'String', 'Greedy', 'DFS', 'Binary Search', 'Database', 'Two Pointers'].map(tag => (
                                <span key={tag} className="bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer transition-all border border-slate-200/50 hover:border-indigo-200 hover:shadow-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
