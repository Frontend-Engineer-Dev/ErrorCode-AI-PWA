import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaEyeSlash, FaEye } from 'react-icons/fa';
import { TypeAnimation } from 'react-type-animation';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 font-sans">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden min-h-[600px] p-2">

                {/* Left Side - Banner */}
                <div className="hidden md:flex flex-col flex-1 bg-[#1a73e8] rounded-2xl p-10 text-white relative overflow-hidden">
                    <div className="z-10 mt-8">
                        <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4 min-h-[140px] lg:min-h-[180px]">
                            <TypeAnimation
                                sequence={[
                                    'Master Data Structures.',
                                    2000,
                                    'Conquer Algorithms.',
                                    2000,
                                    'Ace Your Interviews.',
                                    2000,
                                    'Level Up Your Code.',
                                    2000,
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                            />
                        </h1>
                        <p className="text-blue-100 text-lg max-w-sm mt-6">
                            Join your ultimate hands-on coding practice platform designed to elevate your programming skills.
                        </p>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-14">
                    <div className="w-full max-w-md">

                        <div className="flex justify-center items-center mb-8">
                            <div className="w-10 h-10 bg-[#1a73e8] rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 shadow-sm">
                                EC
                            </div>
                            <span className="text-2xl font-bold text-gray-900 tracking-tight">Error Code - AI</span>
                        </div>

                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
                            <p className="text-gray-500 text-sm">Please login to your account</p>
                        </div>

                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#1a73e8] focus:outline-none transition-shadow placeholder-gray-400 text-gray-700"
                                />
                            </div>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Password"
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#1a73e8] focus:outline-none transition-shadow placeholder-gray-400 text-gray-700"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                                </button>
                            </div>

                            <div className="flex justify-end">
                                <a href="#" className="text-sm text-gray-500 hover:text-[#1a73e8] transition-colors">
                                    Forgot password?
                                </a>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#1a73e8] hover:bg-[#155db1] text-white font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-[#1a73e8]/30"
                            >
                                Login
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
