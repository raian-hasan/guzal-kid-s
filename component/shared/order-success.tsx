/* eslint-disable react/no-unescaped-entities */

"use client";

import Link from "next/link";
import {
    FaCheck,
    FaBoxOpen,
    FaArrowRight,
} from "react-icons/fa";

export default function OrderSuccessPage() {
    return (
        <main className="min-h-screen bg-[#FFF9F7] flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl shadow-[#FF4B5F]/10 p-8 sm:p-12 text-center">

                {/* Success Icon */}
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-7">
                    <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
                        <FaCheck className="text-white text-3xl" />
                    </div>
                </div>

                {/* Success Message */}
                <p className="text-sm font-bold uppercase tracking-[3px] text-[#FF4B5F] mb-3">
                    Order Confirmed
                </p>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
                    Your Order Is Placed!
                </h1>

                <p className="text-gray-500 leading-7 max-w-md mx-auto mb-8">
                    Thank you for shopping with Guzal Kids! Your order has
                    been successfully placed. We will contact you soon to
                    confirm your order.
                </p>

                {/* Order Information */}
                <div className="bg-[#FFF9F7] rounded-2xl p-5 mb-8">
                    <div className="flex items-center justify-center gap-3 text-[#FF4B5F] mb-2">
                        <FaBoxOpen className="text-2xl" />
                        <h2 className="font-bold text-gray-800">
                            What's Next?
                        </h2>
                    </div>

                    <p className="text-sm text-gray-500 leading-6">
                        Our team will review your order and contact you
                        regarding delivery details.
                    </p>
                </div>

                {/* Continue Shopping */}
                <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-3 bg-[#FF4B5F] hover:bg-[#e83c50] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-[#FF4B5F]/20"
                >
                    Continue Shopping
                    <FaArrowRight />
                </Link>

                <p className="text-xs text-gray-400 mt-7">
                    Thank you for choosing Guzal Kids ❤️
                </p>

            </div>
        </main>
    );
}
