
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaUserPlus,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

export default function AdminSignupPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !password) {
            toast.error("Please fill in all fields");
            return;
        }

        if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }

        try {
            setLoading(true);

            const { error } = await authClient.signUp.email({
                name: name.trim(),
                email: email.trim(),
                password,
            });

            if (error) {
                toast.error(error.message || "Registration failed");
                return;
            }

            toast.success("Account created successfully!");
            router.push("/login");
        } catch (error) {
            console.error("Signup error:", error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-[#FFF6E8] px-4 py-10">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-xl border border-[#FFDBD7]">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFDBD7] text-[#FF4B5F]">
                        <FaUserPlus size={27} />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800">
                        Admin Sign Up
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Create your Guzal Kids admin account
                    </p>
                </div>

                {/* Signup Form */}
                <form onSubmit={handleSignup} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>

                        <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                required
                            />
                        </div>
                    </div>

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
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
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
                                placeholder="Minimum 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-12 outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                required
                                minLength={8}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF4B5F]"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] py-3.5 font-semibold text-white transition hover:bg-[#e83c50] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <FaUserPlus />

                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                {/* Login Link */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        href="/admin/login"
                        className="font-semibold text-[#FF4B5F] hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </section>
    );
}
