
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCreditCard,
    FaMoneyBillWave,
    FaShoppingBag,
    FaLock,
    FaArrowLeft,
    FaTruck,
    FaTag,
} from "react-icons/fa";

import {
    CheckoutFormData,
    checkoutSchema,
} from "@/lib/validations/checkoutSchema";

import { useCartStore } from "@/store/cartStore";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const [coupon, setCoupon] = useState("");

    // Zustand Cart
    const items = useCartStore((state) => state.items);
    const clearCart = useCartStore((state) => state.clearCart);
    const router = useRouter();

    // Delivery Charges
    const DHAKA_DELIVERY_CHARGE = 60;
    const OUTSIDE_DELIVERY_CHARGE = 120;

    // Discount
    const discount = 0;

    // Calculate Subtotal
    const subtotal = items.reduce((total, item) => {
        const productPrice =
            Number(item.product.discount_price) > 0
                ? Number(item.product.discount_price)
                : Number(item.product.price);

        return total + productPrice * item.quantity;
    }, 0);

    // React Hook Form
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            deliveryArea: "dhaka",
            paymentMethod: "cod",
            orderNote: "",
        },
    });

    // Watch Delivery Area
    const deliveryArea = watch("deliveryArea");

    // Dynamic Delivery Charge
    const deliveryFee =
        deliveryArea === "outside"
            ? OUTSIDE_DELIVERY_CHARGE
            : DHAKA_DELIVERY_CHARGE;

    // Grand Total
    const grandTotal = subtotal + deliveryFee - discount;

    // Total Cart Quantity
    const totalItems = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Submit Order
    const onSubmit = async (data: CheckoutFormData) => {
        if (items.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        try {
            // Prepare Order Data
            const orderData = {
                customer: {
                    fullName: data.fullName,
                    email: data.email,
                    phone: data.phone,
                    address: data.address,
                    city: data.city,
                    postalCode: data.postalCode || "",
                },

                deliveryArea: data.deliveryArea,

                paymentMethod: data.paymentMethod,

                orderNote: data.orderNote?.trim() || null,

                products: items.map((item) => ({
                    product_id: Number(item.product.id),
                    quantity: item.quantity,
                })),
            };

            // Send Order to API
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(orderData),
            });

            const result = await response.json();

            // Check API Response
            if (!response.ok || !result.status) {
                toast.error(
                    result.message || "Failed to place your order!"
                );
                return;
            }

            // Order Successful
            toast.success("Your order has been placed successfully!");

            // Clear Zustand Cart
            clearCart();

            // Reset Form
            reset();

            router.push("/order-success");

            // Reset Coupon
            setCoupon("");

        } catch (error) {
            console.error("Checkout Error:", error);
            toast.error("Something went wrong. Please try again!");
        }
    };

    // Empty Cart
    if (items.length === 0) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-[#FFF9F7] px-4 py-16">
                <div className="w-full max-w-md rounded-2xl border border-[#F4E5E1] bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0ED]">
                        <FaShoppingBag className="text-3xl text-[#FF4B5F]" />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-800">
                        Your Cart is Empty
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Please add some products to your cart before checkout.
                    </p>

                    <Link
                        href="/"
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#FF4B5F] px-7 py-3 font-semibold text-white transition hover:bg-[#e83c50]"
                    >
                        Continue Shopping
                    </Link>

                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFF9F7] px-4 py-10 sm:px-6 lg:py-14">

            {/* Checkout Banner */}
            <div className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-[#FF4B5F] via-[#FF6878] to-[#FF9A9F] px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">

                <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 right-32 h-56 w-56 rounded-full bg-white/10" />

                <div className="relative z-10 flex flex-col items-center justify-between gap-7 md:flex-row">

                    <div className="max-w-xl text-center md:text-left">

                        <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[2px]">
                            Guzal Kids Shopping
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                            Almost There!
                            <br />
                            <span className="text-[#FFF0D9]">
                                Your Little One's Happiness Awaits.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-lg text-sm leading-7 text-white/90 sm:text-base">
                            Just complete your details and get your favorite products delivered right to your doorstep.
                        </p>

                    </div>

                    <div className="relative flex shrink-0 flex-col items-center rounded-2xl border border-white/20 bg-white/15 px-8 py-6 text-center backdrop-blur-sm">

                        <span className="text-sm font-medium text-white/90">
                            Shopping with
                        </span>

                        <span className="mt-1 text-3xl font-extrabold tracking-wide">
                            GUZAL KIDS
                        </span>

                        <span className="mt-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#FF4B5F]">
                            Made with Love ❤️
                        </span>

                    </div>

                </div>
            </div>

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 text-center">

                    <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#FF4B5F]">
                        Guzal Kids
                    </p>

                    <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
                        Checkout
                    </h1>

                    <p className="mt-3 text-sm text-gray-500">
                        Complete your information to place your order.
                    </p>

                </div>

                {/* Checkout Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
                >

                    {/* Left Side */}
                    <div className="space-y-7 lg:col-span-7">

                        {/* Customer Information */}
                        <div className="rounded-2xl border border-[#F4E5E1] bg-white p-5 shadow-sm sm:p-7">

                            <div className="mb-6 flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                    <FaUser size={17} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Customer Information
                                    </h2>

                                    <p className="text-xs text-gray-400">
                                        Enter your personal details
                                    </p>
                                </div>

                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {/* Full Name */}
                                <div className="sm:col-span-2">
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Full Name
                                    </label>

                                    <div className="relative">
                                        <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                        <input
                                            type="text"
                                            placeholder="Enter your full name"
                                            {...register("fullName")}
                                            className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                        />
                                    </div>

                                    {errors.fullName && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.fullName.message}
                                        </p>
                                    )}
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
                                            placeholder="example@gmail.com"
                                            {...register("email")}
                                            className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                        />
                                    </div>

                                    {errors.email && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Phone Number
                                    </label>

                                    <div className="relative">
                                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                        <input
                                            type="tel"
                                            placeholder="01XXXXXXXXX"
                                            {...register("phone")}
                                            className="w-full rounded-xl border border-gray-200 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                        />
                                    </div>

                                    {errors.phone && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.phone.message}
                                        </p>
                                    )}
                                </div>

                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="rounded-2xl border border-[#F4E5E1] bg-white p-5 shadow-sm sm:p-7">

                            <div className="mb-6 flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                    <FaMapMarkerAlt size={18} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Shipping Address
                                    </h2>

                                    <p className="text-xs text-gray-400">
                                        Where should we deliver your order?
                                    </p>
                                </div>

                            </div>

                            <div className="space-y-5">

                                {/* Address */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Full Address
                                    </label>

                                    <textarea
                                        rows={3}
                                        placeholder="House number, road, area..."
                                        {...register("address")}
                                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                    />

                                    {errors.address && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.address.message}
                                        </p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    {/* City */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            City / District
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Enter your city"
                                            {...register("city")}
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                        />

                                        {errors.city && (
                                            <p className="mt-1.5 text-xs text-red-500">
                                                {errors.city.message}
                                            </p>
                                        )}
                                    </div>

                                    {/* Postal Code */}
                                    <div>
                                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                                            Postal Code
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Enter postal code"
                                            {...register("postalCode")}
                                            className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                        />

                                        {errors.postalCode && (
                                            <p className="mt-1.5 text-xs text-red-500">
                                                {errors.postalCode.message}
                                            </p>
                                        )}
                                    </div>

                                </div>

                                {/* Delivery Area */}
                                <div>
                                    <label className="mb-3 block text-sm font-semibold text-gray-700">
                                        Delivery Location
                                    </label>

                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                        <label
                                            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${deliveryArea === "dhaka"
                                                ? "border-[#FF4B5F] bg-[#FFF5F3]"
                                                : "border-gray-200 hover:border-[#FF4B5F]"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                value="dhaka"
                                                {...register("deliveryArea")}
                                                className="h-4 w-4 accent-[#FF4B5F]"
                                            />

                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-gray-800">
                                                    Inside Dhaka
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    $60 Delivery Charge
                                                </p>
                                            </div>
                                        </label>

                                        <label
                                            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${deliveryArea === "outside"
                                                ? "border-[#FF4B5F] bg-[#FFF5F3]"
                                                : "border-gray-200 hover:border-[#FF4B5F]"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                value="outside"
                                                {...register("deliveryArea")}
                                                className="h-4 w-4 accent-[#FF4B5F]"
                                            />

                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-gray-800">
                                                    Outside Dhaka
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    $120 Delivery Charge
                                                </p>
                                            </div>
                                        </label>

                                    </div>

                                    {errors.deliveryArea && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.deliveryArea.message}
                                        </p>
                                    )}
                                </div>

                                {/* Order Note */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Order Note (Optional)
                                    </label>

                                    <textarea
                                        rows={2}
                                        placeholder="Any special instructions for your order?"
                                        {...register("orderNote")}
                                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="rounded-2xl border border-[#F4E5E1] bg-white p-5 shadow-sm sm:p-7">

                            <div className="mb-6 flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                    <FaCreditCard size={19} />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Payment Method
                                    </h2>

                                    <p className="text-xs text-gray-400">
                                        Select your preferred payment method
                                    </p>
                                </div>

                            </div>

                            <div className="space-y-3">

                                {/* Cash on Delivery */}
                                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-[#FF4B5F] bg-[#FFF5F3] p-4">
                                    <input
                                        type="radio"
                                        value="cod"
                                        {...register("paymentMethod")}
                                        className="h-4 w-4 accent-[#FF4B5F]"
                                    />

                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#FF4B5F]">
                                        <FaMoneyBillWave size={20} />
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-sm font-bold text-gray-800">
                                            Cash on Delivery
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Pay when your order arrives
                                        </p>
                                    </div>
                                </label>

                                {/* bKash */}
                                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#FF4B5F]">
                                    <input
                                        type="radio"
                                        value="bkash"
                                        {...register("paymentMethod")}
                                        className="h-4 w-4 accent-[#FF4B5F]"
                                    />

                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E2136E] text-xs font-bold text-white">
                                        bKash
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-sm font-bold text-gray-800">
                                            bKash
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Pay using your bKash account
                                        </p>
                                    </div>
                                </label>

                                {/* Nagad */}
                                <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-[#FF4B5F]">
                                    <input
                                        type="radio"
                                        value="nagad"
                                        {...register("paymentMethod")}
                                        className="h-4 w-4 accent-[#FF4B5F]"
                                    />

                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F15A24] text-xs font-bold text-white">
                                        Nagad
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="text-sm font-bold text-gray-800">
                                            Nagad
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Pay using your Nagad account
                                        </p>
                                    </div>
                                </label>

                            </div>

                            {errors.paymentMethod && (
                                <p className="mt-2 text-xs text-red-500">
                                    {errors.paymentMethod.message}
                                </p>
                            )}

                        </div>

                    </div>

                    {/* Right Side - Order Summary */}
                    <div className="lg:sticky lg:top-8 lg:col-span-5">

                        <div className="overflow-hidden rounded-2xl border border-[#F4E5E1] bg-white shadow-sm">

                            {/* Summary Header */}
                            <div className="border-b border-[#F4E5E1] bg-[#FFF5F3] px-5 py-5 sm:px-6">

                                <div className="flex items-center gap-3">

                                    <FaShoppingBag className="text-[#FF4B5F]" size={20} />

                                    <h2 className="text-xl font-bold text-gray-800">
                                        Your Order
                                    </h2>

                                    <span className="ml-auto rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#FF4B5F]">
                                        {totalItems} Items
                                    </span>

                                </div>

                            </div>

                            <div className="p-5 sm:p-6">

                                {/* Product List */}
                                <div className="space-y-5">

                                    {items.map((item) => {
                                        const product = item.product;

                                        const productPrice =
                                            Number(product.discount_price) > 0
                                                ? Number(product.discount_price)
                                                : Number(product.price);

                                        return (
                                            <div
                                                key={product.id}
                                                className="flex gap-4"
                                            >

                                                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#F4E5E1] bg-[#FFF5F3]">

                                                    <Image
                                                        src={product.main_image}
                                                        alt={product.title}
                                                        fill
                                                        unoptimized
                                                        sizes="80px"
                                                        className="object-cover"
                                                    />

                                                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#FF4B5F] text-xs font-bold text-white">
                                                        {item.quantity}
                                                    </span>

                                                </div>

                                                <div className="flex min-w-0 flex-1 flex-col justify-center">

                                                    <h3 className="line-clamp-2 text-sm font-bold text-gray-800">
                                                        {product.title}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        Quantity: {item.quantity}
                                                    </p>

                                                    <p className="mt-2 font-bold text-[#FF4B5F]">
                                                        ${(productPrice * item.quantity).toLocaleString("en-US")}
                                                    </p>

                                                </div>

                                            </div>
                                        );
                                    })}

                                </div>

                                {/* Coupon */}
                                <div className="my-6 border-t border-dashed border-gray-200 pt-6">

                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Discount Coupon
                                    </label>

                                    <div className="flex gap-2">

                                        <div className="relative flex-1">
                                            <FaTag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                            <input
                                                type="text"
                                                value={coupon}
                                                onChange={(e) => setCoupon(e.target.value)}
                                                placeholder="Enter coupon code"
                                                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-[#FF4B5F]"
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                toast.info("Coupon functionality will be added later.")
                                            }
                                            className="rounded-xl bg-gray-800 px-5 text-sm font-semibold text-white transition hover:bg-gray-700"
                                        >
                                            Apply
                                        </button>

                                    </div>

                                </div>

                                {/* Price Details */}
                                <div className="space-y-4 border-t border-dashed border-gray-200 pt-6">

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-500">
                                            Subtotal
                                        </span>

                                        <span className="font-semibold text-gray-800">
                                            ${subtotal.toLocaleString("en-US")}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="flex items-center gap-2 text-gray-500">
                                            <FaTruck className="text-[#FF4B5F]" />
                                            Delivery Charge
                                        </span>

                                        <span className="font-semibold text-gray-800">
                                            ${deliveryFee}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-500">
                                            Discount
                                        </span>

                                        <span className="font-semibold text-green-600">
                                            -${discount}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-gray-100 pt-5">

                                        <span className="text-base font-bold text-gray-800">
                                            Grand Total
                                        </span>

                                        <span className="text-2xl font-bold text-[#FF4B5F]">
                                            ${grandTotal.toLocaleString("en-US")}
                                        </span>

                                    </div>

                                </div>

                                {/* Place Order */}
                                <div className="mt-7 space-y-4">

                                    <button
                                        type="submit"
                                        disabled={isSubmitting || items.length === 0}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] py-4 font-bold text-white shadow-lg shadow-[#FF4B5F]/20 transition hover:bg-[#e83c50] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <FaLock size={13} />

                                        {isSubmitting
                                            ? "Processing..."
                                            : `Place Order · $${grandTotal.toLocaleString("en-US")}`}
                                    </button>

                                    <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                                        <FaLock size={11} />
                                        Your information is safe and secure
                                    </div>

                                </div>

                            </div>
                        </div>

                        {/* Back to Cart */}
                        <Link
                            href="/cart"
                            className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#FF4B5F]"
                        >
                            <FaArrowLeft size={12} />
                            Return to Cart
                        </Link>

                    </div>

                </form>

            </div>
        </section>
    );
}
