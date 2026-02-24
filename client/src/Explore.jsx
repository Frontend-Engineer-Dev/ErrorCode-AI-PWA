import React, { useState } from 'react';
import Navbar from './components/Navbar';
import { ChevronDown, CheckCircle2, PlayCircle, Zap, TrendingUp, BookOpen, Code2, Award, ChevronRight, Search } from 'lucide-react';

export default function Explore() {
    const [hoveredRow, setHoveredRow] = useState(null);

    const courses = [
        { id: 1, title: "CORDOVA TAHAP 2", instructor: "Niall Cruz", desc: "Backend development with Cordova.", level: "Pemula", pts: "200 pts", type: "Reguler", tags: ["Mobile", "Backend"], status: "completed" },
        { id: 2, title: "SWIFT 2.0", instructor: "Roy Simpson", desc: "iOS App development using Swift.", level: "Menengah", pts: "250 pts", type: "Reguler", tags: ["iOS", "Mobile"], status: "in-progress" },
        { id: 3, title: "C++ TAHAP 2", instructor: "Travis Gutierrez", desc: "Advanced backend using C++.", level: "Lanjutan", pts: "300 pts", type: "Reguler", tags: ["Systems", "Backend"], status: "" },
        { id: 4, title: "NODE. JS TAHAP 2", instructor: "Emilie Greene", desc: "Advanced backend using Node JS.", level: "Menengah", pts: "250 pts", type: "Reguler", tags: ["Web", "Backend"], status: "" },
        { id: 5, title: "SCALA TAHAP 1", instructor: "Cody Paul", desc: "Intro to backend with Scala.", level: "Pemula", pts: "200 pts", type: "Reguler", tags: ["Functional", "Backend"], status: "completed" },
        { id: 6, title: "CORDOVA TAHAP 1", instructor: "Philip Sanders", desc: "Intro to Cordova.", level: "Pemula", pts: "200 pts", type: "Reguler", tags: ["Mobile", "Backend"], status: "" },
        { id: 7, title: "NODE. JS TAHAP 2", instructor: "Hattie May", desc: "Backend using Node JS.", level: "Lanjutan", pts: "300 pts", type: "Reguler", tags: ["Web", "Backend"], status: "in-progress" },
        { id: 8, title: "C++ TAHAP 1", instructor: "Harriett Berry", desc: "Intro to C++ backend.", level: "Pemula", pts: "200 pts", type: "Reguler", tags: ["Systems", "Backend"], status: "completed" },
        { id: 9, title: "RAILS TAHAP 1", instructor: "Mollie Jefferson", desc: "Backend using Ruby on Rails.", level: "Pemula", pts: "200 pts", type: "Reguler", tags: ["Web", "Backend"], status: "" },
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
                                Explore new <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600">horizons</span>
                            </h1>
                            <p className="text-slate-500 text-base sm:text-lg leading-relaxed font-medium">
                                Discover new courses tailored to your interests. Build your skills from beginner to advanced with our structured learning paths.
                            </p>
                        </div>
                        <div className="hidden sm:flex relative z-10 items-center justify-center p-8 bg-white/60 rounded-3xl border border-white backdrop-blur-xl mt-6 sm:mt-0 shadow-xl shadow-slate-200/50 group-hover:scale-105 transition-transform duration-500">
                            <div className="text-center">
                                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-violet-600 mb-2 drop-shadow-sm">
                                    12+
                                </div>
                                <div className="text-sm text-slate-500 uppercase tracking-widest font-bold">
                                    New Courses
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end space-y-4 sm:space-y-0 relative z-20 pt-4">
                        <div className="flex space-x-4">
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group">
                                <BookOpen size={18} className="mr-2.5 text-indigo-500 group-hover:scale-110 transition-transform" />
                                Categories <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group">
                                <Zap size={18} className="mr-2.5 text-yellow-500 group-hover:scale-110 transition-transform" />
                                Level <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                            <button className="bg-white border border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 text-sm px-6 py-3 rounded-2xl flex items-center text-slate-700 font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 group hidden min-[500px]:flex">
                                <CheckCircle2 size={18} className="mr-2.5 text-teal-500 group-hover:scale-110 transition-transform" />
                                Status <ChevronDown size={16} className="ml-2 text-slate-400" />
                            </button>
                        </div>
                        <div className="text-sm text-slate-500 font-medium bg-white px-5 py-2.5 rounded-2xl border border-slate-200/60 shadow-sm">
                            <span className="text-slate-800 font-black text-base mr-1">145</span> Courses Available
                        </div>
                    </div>

                    {/* Course Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 w-full mb-8">
                        {courses.map((course) => {
                            const bgColors = {
                                'Pemula': 'bg-amber-500',
                                'Menengah': 'bg-emerald-500',
                                'Lanjutan': 'bg-cyan-500'
                            };
                            const textColors = {
                                'Pemula': 'text-amber-500',
                                'Menengah': 'text-emerald-500',
                                'Lanjutan': 'text-cyan-500'
                            };
                            const colorClass = bgColors[course.level] || 'bg-indigo-500';
                            const textColor = textColors[course.level] || 'text-indigo-500';

                            return (
                                <div
                                    key={course.id}
                                    className="bg-white p-8 border border-slate-100 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all duration-300 flex flex-col h-full"
                                >
                                    <div className="flex items-center space-x-3 mb-6">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold ${colorClass}`}>
                                            {course.title.charAt(0)}
                                        </div>
                                        <span className={`text-xs font-black uppercase tracking-wider ${textColor}`}>
                                            {course.tags[0] || 'GENERAL'}
                                        </span>
                                    </div>

                                    <h3 className="text-[17px] font-medium text-slate-800 leading-snug mb-4">
                                        {course.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm leading-relaxed mb-10 flex-1">
                                        {course.desc}
                                    </p>

                                    <button className={`w-full py-3.5 border border-slate-200 rounded text-xs font-bold tracking-widest hover:bg-slate-50 transition-colors ${textColor}`}>
                                        DETAILS
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-center space-x-2 w-full pt-4">
                        <button className="px-4 py-2 rounded-xl text-slate-400 font-bold hover:text-slate-700 hover:bg-slate-100 transition-all text-sm disabled:opacity-50" disabled>Previous</button>
                        <button className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-black text-sm shadow-lg shadow-indigo-500/30 flex items-center justify-center hover:-translate-y-0.5 transition-transform">1</button>
                        <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">2</button>
                        <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">3</button>
                        <span className="text-slate-400 px-1 font-bold">...</span>
                        <button className="w-10 h-10 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all font-bold text-sm flex items-center justify-center">15</button>
                        <button className="px-4 py-2 rounded-xl text-slate-600 font-bold hover:text-indigo-600 hover:bg-indigo-50 transition-all text-sm flex items-center group">Next <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" /></button>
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
                            Your Learning Stats
                        </h3>

                        <div className="flex items-center justify-between mb-2 relative z-10">
                            <div className="relative w-32 h-32 flex items-center justify-center drop-shadow-sm">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="56" fill="none" className="stroke-slate-100" strokeWidth="12" />
                                    <circle cx="64" cy="64" r="56" fill="none" className="stroke-indigo-500 stroke-[12px] drop-shadow-[0_4px_10px_rgba(99,102,241,0.3)]" strokeDasharray="351.8" strokeDashoffset="200" strokeLinecap="round" />
                                </svg>
                                <div className="absolute flex flex-col items-center justify-center">
                                    <span className="text-3xl font-black text-slate-800">12</span>
                                    <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Completed</span>
                                </div>
                            </div>
                            <div className="flex-1 ml-8 space-y-6">
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-teal-600">Pemula</span>
                                        <span className="text-slate-800">10<span className="text-slate-400 font-medium ml-1">/45</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-teal-500 h-full rounded-full shadow-[0_0_10px_rgba(45,212,191,0.3)]" style={{ width: '22%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-amber-500">Menengah</span>
                                        <span className="text-slate-800">2<span className="text-slate-400 font-medium ml-1">/60</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-amber-400 h-full rounded-full shadow-[0_0_10px_rgba(251,191,36,0.3)]" style={{ width: '3.3%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-rose-500">Lanjutan</span>
                                        <span className="text-slate-800">0<span className="text-slate-400 font-medium ml-1">/40</span></span>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                        <div className="bg-rose-500 h-full rounded-full shadow-[0_0_10px_rgba(244,63,94,0.3)]" style={{ width: '0%' }}></div>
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
                                Learning Paths
                            </h3>
                            <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl hover:bg-indigo-100 cursor-pointer transition-colors">See All</span>
                        </div>

                        <div className="space-y-4">
                            {[
                                { title: 'Backend Masterclass', desc: 'Node.js, C++, and Scala', icon: '💻', from: 'from-orange-400', to: 'to-rose-500' },
                                { title: 'Mobile Dev Track', desc: 'Swift, Cordova, React Native', icon: '📱', from: 'from-indigo-400', to: 'to-cyan-500' },
                                { title: 'Fullstack Bootcamp', desc: 'From zero to hero', icon: '🚀', from: 'from-emerald-400', to: 'to-teal-500' }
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

                    {/* Popular Topics Card */}
                    <div className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                        <h3 className="text-slate-800 font-extrabold text-xl mb-6 flex items-center">
                            Popular Topics
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                            {['Frontend', 'Backend', 'Mobile', 'Data Science', 'Machine Learning', 'DevOps', 'Cloud', 'Cybersecurity', 'Database', 'System Design'].map(tag => (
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

