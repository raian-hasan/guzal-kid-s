
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { toast } from "react-toastify";

import {
    FaEnvelope,
    FaLock,
    FaSignInAlt,
    FaEye,
    FaEyeSlash,
    FaMagic,
} from "react-icons/fa";

import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    // Get Demo Credentials from Environment Variables
    const DEMO_EMAIL = process.env.NEXT_PUBLIC_DEMO_EMAIL?.trim() || "";
    const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD?.trim() || "";

    // Auto Fill Demo Credentials
    const handleAutoFill = () => {
        if (!DEMO_EMAIL || !DEMO_PASSWORD) {
            toast.error("Demo credentials are not configured!");
            console.error("Missing NEXT_PUBLIC_DEMO_EMAIL or NEXT_PUBLIC_DEMO_PASSWORD");
            return;
        }

        setEmail(DEMO_EMAIL);
        setPassword(DEMO_PASSWORD);

        toast.success("Demo credentials filled successfully!");
    };

    // Normal Login
    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!email.trim() || !password) {
            toast.error("Please enter your email and password");
            return;
        }

        try {
            setLoading(true);

            const { error } = await authClient.signIn.email({
                email: email.trim(),
                password,
            });

            if (error) {
                toast.error(error.message || "Login failed");
                return;
            }

            toast.success("Login successful!");

            router.replace("/admin");
            router.refresh();

        } catch (error) {
            console.error("Login error:", error);
            toast.error("Something went wrong!");

        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="flex min-h-screen items-center justify-center bg-[#FFF6E8] px-4 py-10">

            <div className="w-full max-w-md rounded-2xl border border-[#FFDBD7] bg-white p-6 shadow-xl sm:p-8">

                {/* Header */}
                <div className="mb-8 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFDBD7] text-[#FF4B5F]">
                        <FaSignInAlt size={27} />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Login
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Login to your Guzal Kids dashboard
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>

                        <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10 disabled:bg-gray-50"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Password
                        </label>

                        <div className="relative">
                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-12 outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10 disabled:bg-gray-50"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                disabled={loading}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF4B5F]"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    {/* Forgot Password */}
                    <div className="text-right">
                        <a
                            href="/forgot-password"
                            className="text-sm font-semibold text-[#FF4B5F] hover:underline"
                        >
                            Forgot Password?
                        </a>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] py-3.5 font-semibold text-white transition hover:bg-[#e83c50] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FaSignInAlt />

                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                {/* Divider */}
                <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gray-200" />

                    <span className="text-xs font-medium text-gray-400">
                        OR
                    </span>

                    <div className="h-px flex-1 bg-gray-200" />
                </div>

                {/* Auto Fill Button */}
                <button
                    type="button"
                    onClick={handleAutoFill}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FF4B5F] bg-[#FFF5F3] py-3.5 font-semibold text-[#FF4B5F] transition hover:bg-[#FFDBD7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <FaMagic />
                    Auto Fill Demo Credentials
                </button>

                <p className="mt-4 text-center text-xs text-gray-400">
                    Demo access is available for portfolio visitors.
                </p>

            </div>
        </section>
    );
}
