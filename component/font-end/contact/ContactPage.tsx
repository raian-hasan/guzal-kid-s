
/* eslint-disable react/no-unescaped-entities */

"use client";

import axios from "axios";
import { useState } from "react";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaSpinner,
    FaClock,
} from "react-icons/fa";
import { toast } from "react-toastify";

export default function ContactPage() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    // Handle Input Change
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    // Submit Contact Form
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email.trim())) {
            toast.error("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            const { data } = await axios.post("/api/contact", {
                name: formData.name.trim(),
                email: formData.email.trim(),
                subject: formData.subject.trim(),
                message: formData.message.trim(),
            });

            if (!data.success) {
                toast.error(data.message || "Failed to send message.");
                return;
            }

            toast.success(
                data.message || "Message sent successfully!"
            );

            // Reset Form
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });

        } catch (error) {
            console.error("Contact Form Error:", error);

            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to send message. Please try again."
                );
            } else {
                toast.error(
                    "Something went wrong. Please try again."
                );
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen bg-[#FFF9F8]">

            {/* Contact Header */}
            <section className="relative overflow-hidden bg-[#FFF0ED] px-4 pb-[65px] pt-[145px] text-center sm:pb-[85px] sm:pt-[160px]">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -left-12 top-32 h-32 w-32 rounded-full bg-[#FFDBD7]/50 blur-2xl sm:h-48 sm:w-48" />

                <div className="pointer-events-none absolute -right-12 bottom-0 h-40 w-40 rounded-full bg-white/70 blur-2xl sm:h-56 sm:w-56" />

                <div className="relative z-10 mx-auto max-w-[800px]">

                    <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-[11px] font-bold tracking-[3px] text-[#FF4B5F] shadow-sm">
                        GET IN TOUCH
                    </span>

                    <h1 className="font-exo text-[32px] font-bold text-gray-800 sm:text-[45px] md:text-[50px]">
                        Contact Us
                    </h1>

                    <p className="mx-auto mt-4 max-w-[600px] text-[13px] leading-7 text-gray-600 sm:text-[15px]">
                        Have a question or need help? We would love to hear
                        from you. Send us a message and we will get back to you.
                    </p>

                    {/* Decorative Line */}
                    <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#FF4B5F]" />

                </div>

            </section>

            {/* Contact Content */}
            <section className="mx-auto max-w-[1200px] px-4 py-[50px] sm:px-6 sm:py-[70px] lg:px-8">

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-10">

                    {/* Contact Information */}
                    <div className="rounded-[15px] bg-[#FF4B5F] p-6 text-white sm:p-8 lg:col-span-2">

                        <span className="text-[11px] font-bold tracking-[2px] text-white/80">
                            CONTACT INFORMATION
                        </span>

                        <h2 className="mt-3 font-exo text-[27px] font-bold leading-tight sm:text-[32px]">
                            Let's Talk About Something Great!
                        </h2>

                        <p className="mt-4 text-[13px] leading-7 text-white/85">
                            We are always happy to help you. Feel free to
                            contact us for any questions about our products
                            and services.
                        </p>

                        {/* Contact Details */}
                        <div className="mt-9 space-y-7">

                            {/* Email */}
                            <div className="flex items-start gap-4">

                                <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-[10px] bg-white/15 text-[17px]">
                                    <FaEnvelope />
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-bold">
                                        Email Address
                                    </h3>

                                    <a
                                        href="mailto:info@guzalkids.com"
                                        className="mt-1 block text-[12px] text-white/85 transition hover:text-white sm:text-[13px]"
                                    >
                                        info@guzalkids.com
                                    </a>
                                </div>

                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4">

                                <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-[10px] bg-white/15 text-[17px]">
                                    <FaPhoneAlt />
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-bold">
                                        Phone Number
                                    </h3>

                                    <a
                                        href="tel:+8801234567890"
                                        className="mt-1 block text-[12px] text-white/85 transition hover:text-white sm:text-[13px]"
                                    >
                                        +880 1234-567890
                                    </a>
                                </div>

                            </div>

                            {/* Location */}
                            <div className="flex items-start gap-4">

                                <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-[10px] bg-white/15 text-[17px]">
                                    <FaMapMarkerAlt />
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-bold">
                                        Our Location
                                    </h3>

                                    <p className="mt-1 text-[12px] text-white/85 sm:text-[13px]">
                                        Dhaka, Bangladesh
                                    </p>
                                </div>

                            </div>

                            {/* Working Hours */}
                            <div className="flex items-start gap-4">

                                <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-[10px] bg-white/15 text-[17px]">
                                    <FaClock />
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-bold">
                                        Working Hours
                                    </h3>

                                    <p className="mt-1 text-[12px] text-white/85 sm:text-[13px]">
                                        Saturday - Thursday
                                    </p>

                                    <p className="text-[12px] text-white/85 sm:text-[13px]">
                                        10:00 AM - 8:00 PM
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="rounded-[15px] border border-[#F0D8D5] bg-white p-5 shadow-sm sm:p-8 lg:col-span-3">

                        <span className="text-[11px] font-bold tracking-[2px] text-[#FF4B5F]">
                            SEND US A MESSAGE
                        </span>

                        <h2 className="mt-2 font-exo text-[25px] font-bold text-gray-800 sm:text-[30px]">
                            We'd Love to Hear From You
                        </h2>

                        <p className="mt-2 text-[13px] leading-6 text-gray-500">
                            Fill out the form below and we will contact you soon.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-7 space-y-5"
                        >

                            {/* Name & Email */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-[13px] font-semibold text-gray-700">
                                        Your Name *
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        maxLength={100}
                                        disabled={loading}
                                        className="w-full rounded-[8px] border border-[#F0D8D5] bg-[#FFF9F8] px-4 py-3 text-[13px] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] disabled:opacity-60"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-[13px] font-semibold text-gray-700">
                                        Email Address *
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        maxLength={255}
                                        disabled={loading}
                                        className="w-full rounded-[8px] border border-[#F0D8D5] bg-[#FFF9F8] px-4 py-3 text-[13px] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] disabled:opacity-60"
                                    />
                                </div>

                            </div>

                            {/* Subject */}
                            <div>
                                <label className="mb-2 block text-[13px] font-semibold text-gray-700">
                                    Subject *
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is your message about?"
                                    required
                                    maxLength={200}
                                    disabled={loading}
                                    className="w-full rounded-[8px] border border-[#F0D8D5] bg-[#FFF9F8] px-4 py-3 text-[13px] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] disabled:opacity-60"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label className="mb-2 block text-[13px] font-semibold text-gray-700">
                                    Your Message *
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows={6}
                                    required
                                    maxLength={5000}
                                    disabled={loading}
                                    className="w-full resize-none rounded-[8px] border border-[#F0D8D5] bg-[#FFF9F8] px-4 py-3 text-[13px] text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] disabled:opacity-60"
                                />

                                <p className="mt-1 text-right text-[11px] text-gray-400">
                                    {formData.message.length}/5000
                                </p>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex w-full items-center justify-center gap-3 rounded-[8px] bg-[#FF4B5F] px-6 py-[14px] text-[13px] font-bold text-white transition-all duration-300 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {loading ? (
                                    <>
                                        <FaSpinner className="animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <FaPaperPlane />
                                    </>
                                )}
                            </button>

                        </form>

                    </div>

                </div>

            </section>

        </section>
    );
}
