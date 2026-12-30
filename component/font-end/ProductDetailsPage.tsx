
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { toast } from "react-toastify";
import { useCartStore } from "@/store/cartStore";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "swiper/css/free-mode";

import {
    FaStar,
    FaCheck,
    FaShoppingCart,
    FaRegHeart,
    FaRegCommentDots,
    FaBalanceScale,
    FaShieldAlt,
    FaTruck,
    FaUndoAlt,
    FaChevronLeft,
    FaChevronRight,
} from "react-icons/fa";

interface Product {
    id: number;
    title: string;
    slug: string;
    ratting: number;
    price: number;
    discount_price: number | null;
    short_description: string;
    main_image: string;
    product_type: string;
    image_gallaries?: {
        id?: number;
        product_id?: number;
        src: string;
        alt?: string;
    }[];
}

const ProductDetailsPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const addToCart = useCartStore((state) => state.addToCart);

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

    // Fetch Product
    useEffect(() => {
        const controller = new AbortController();

        const getProduct = async () => {
            try {
                setLoading(true);

                const { data } = await axios.get(
                    `/api/products?slug=${encodeURIComponent(slug)}`,
                    { signal: controller.signal }
                );

                if (data.status && data.data) {
                    setProduct(data.data);
                } else {
                    setProduct(null);
                }
            } catch (error) {
                if (!axios.isCancel(error)) {
                    console.log("Product Details Error:", error);
                    setProduct(null);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        if (slug) getProduct();

        return () => controller.abort();
    }, [slug]);

    // Loading
    if (loading) {
        return (
            <section className="flex min-h-[70vh] items-center justify-center bg-[#FFFCF5]">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FFDBD7] border-t-[#FF4B5F]" />
            </section>
        );
    }

    // Product Not Found
    if (!product) {
        return (
            <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#FFFCF5] text-center">
                <h2 className="font-exo text-3xl font-bold text-gray-900">
                    Product Not Found!
                </h2>

                <Link
                    href="/shop"
                    className="mt-6 rounded-full bg-[#FF4B5F] px-7 py-3 text-sm font-semibold text-white hover:bg-black"
                >
                    Back To Shop
                </Link>
            </section>
        );
    }

    // Product Images
    const galleryImages = (product.image_gallaries || [])
        .map((item) => item.src)
        .filter((image): image is string => Boolean(image));

    const allImages = Array.from(
        new Set([product.main_image, ...galleryImages].filter(Boolean))
    );

    // Price
    const hasDiscount =
        Number(product.discount_price) > 0 &&
        Number(product.discount_price) < Number(product.price);

    const currentPrice = hasDiscount
        ? Number(product.discount_price)
        : Number(product.price);

    const discountPercentage = hasDiscount
        ? Math.round(
            ((Number(product.price) - currentPrice) /
                Number(product.price)) *
            100
        )
        : 0;

    // Add To Cart
    const handleAddToCart = () => {
        const cartProduct = {
            ...product,
            image_gallaries: galleryImages,
            product_type: product.product_type as "regular" | "trendy_kids",
        } as Parameters<typeof addToCart>[0];

        addToCart(cartProduct, 1);
        toast.success("Product added to cart successfully!");
    };

    return (
        <section className="min-h-screen bg-[#FFFCF5]">
            {/* Product Details Banner */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#FFE5E7] via-[#FFF1ED] to-[#FFF5E8] px-4 py-14 sm:px-8 sm:py-16 lg:px-14 xl:px-20">
                <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-[#FF4B5F]/10" />
                <div className="absolute -bottom-20 left-[15%] h-48 w-48 rounded-full bg-[#F9B64C]/15" />

                <div className="relative mx-auto max-w-[1400px]">
                    <div className="max-w-xl pt-[100px]">
                        <span className="mb-3 inline-block rounded-full bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[2px] text-[#FF4B5F]">
                            Guzal Kids Collection
                        </span>

                        <h1 className="font-exo text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                            Product Details
                        </h1>

                        <p className="mt-3 max-w-md text-sm leading-7 text-gray-600">
                            Discover something special for your little ones.
                            Quality products, endless smiles!
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
                            <Link href="/" className="hover:text-[#FF4B5F]">
                                Home
                            </Link>
                            <span>/</span>
                            <Link href="/shop" className="hover:text-[#FF4B5F]">
                                Shop
                            </Link>
                            <span>/</span>
                            <span className="max-w-[200px] truncate text-[#FF4B5F]">
                                {product.title}
                            </span>
                        </div>
                    </div>

                    <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 items-center justify-center sm:flex lg:right-20">
                        <div className="flex h-36 w-36 rotate-6 items-center justify-center rounded-full border-[10px] border-white/60 bg-white/50 text-7xl shadow-lg lg:h-48 lg:w-48 lg:text-8xl">
                            🧸
                        </div>
                    </div>
                </div>
            </section>

            <div className="px-4 py-10 sm:px-8 lg:px-14 xl:px-20">
                <div className="mx-auto max-w-[1400px]">
                    {/* Product Details */}
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
                        {/* Product Gallery */}
                        <div className="flex min-w-0 flex-col gap-4 sm:flex-row">
                            {/* Thumbnail Slider */}
                            {allImages.length > 1 && (
                                <div className="order-2 w-full min-w-0 sm:order-1 sm:w-[65px] sm:shrink-0">
                                    <Swiper
                                        key={allImages.length}
                                        onSwiper={setThumbsSwiper}
                                        modules={[Thumbs, FreeMode]}
                                        direction="horizontal"
                                        watchSlidesProgress
                                        freeMode
                                        spaceBetween={10}
                                        slidesPerView="auto"
                                        breakpoints={{
                                            640: {
                                                direction: "vertical",
                                                slidesPerView: 5,
                                                spaceBetween: 10,
                                            },
                                        }}
                                        className="product-thumbs-swiper"
                                    >
                                        {allImages.map((image, index) => (
                                            <SwiperSlide key={image + index}>
                                                <div className="product-thumb-item h-[65px] w-[65px] cursor-pointer overflow-hidden rounded-xl border-2 border-transparent bg-white p-1 shadow-sm transition">
                                                    <Image
                                                        src={image}
                                                        alt={`${product.title} thumbnail ${index + 1}`}
                                                        width={65}
                                                        height={65}
                                                        className="h-full w-full object-contain"
                                                    />
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>
                            )}

                            {/* Main Image Slider */}
                            <div className="group relative order-1 min-w-0 flex-1 overflow-hidden rounded-2xl bg-white p-3 sm:order-2 sm:p-6 lg:p-8">
                                <Swiper
                                    modules={[Navigation, Thumbs, Autoplay]}
                                    navigation={{
                                        prevEl: ".product-prev",
                                        nextEl: ".product-next",
                                    }}
                                    thumbs={{
                                        swiper:
                                            thumbsSwiper && !thumbsSwiper.destroyed
                                                ? thumbsSwiper
                                                : null,
                                    }}
                                    autoplay={
                                        allImages.length > 1
                                            ? {
                                                delay: 3000,
                                                disableOnInteraction: false,
                                                pauseOnMouseEnter: true,
                                            }
                                            : false
                                    }
                                    loop={allImages.length > 1}
                                    speed={700}
                                    spaceBetween={10}
                                    slidesPerView={1}
                                    className="product-main-swiper"
                                >
                                    {allImages.map((image, index) => (
                                        <SwiperSlide key={image + index}>
                                            <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[400px] lg:min-h-[470px]">
                                                <Image
                                                    src={image}
                                                    alt={`${product.title} ${index + 1}`}
                                                    width={650}
                                                    height={650}
                                                    priority={index === 0}
                                                    className="h-auto max-h-[350px] w-full object-contain sm:max-h-[400px] lg:max-h-[430px]"
                                                />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>

                                {/* Discount Badge */}
                                {hasDiscount && (
                                    <span className="absolute left-4 top-4 z-10 rounded-md bg-[#FF4B5F] px-3 py-1.5 text-xs font-semibold text-white sm:left-5 sm:top-5">
                                        {discountPercentage}% OFF
                                    </span>
                                )}

                                {/* Navigation Buttons */}
                                {allImages.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            className="product-prev absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs text-gray-700 shadow-md transition hover:bg-[#FF4B5F] hover:text-white sm:left-5 sm:h-9 sm:w-9"
                                            aria-label="Previous image"
                                        >
                                            <FaChevronLeft />
                                        </button>

                                        <button
                                            type="button"
                                            className="product-next absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs text-gray-700 shadow-md transition hover:bg-[#FF4B5F] hover:text-white sm:right-5 sm:h-9 sm:w-9"
                                            aria-label="Next image"
                                        >
                                            <FaChevronRight />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Product Information */}
                        <div className="flex min-w-0 flex-col">
                            <div className="mb-5 flex justify-end text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                                <Link href="/shop" className="hover:text-[#FF4B5F]">
                                    ‹ Back To Shop
                                </Link>
                            </div>

                            <h2 className="font-exo text-2xl font-bold leading-tight text-gray-950 sm:text-3xl lg:text-[34px]">
                                {product.title}
                            </h2>

                            {/* Rating */}
                            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                                <div className="flex items-center gap-0.5 text-[#F6BD45]">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar
                                            key={star}
                                            className={
                                                star <= Math.round(
                                                    Number(product.ratting) || 0
                                                )
                                                    ? "text-[#F6BD45]"
                                                    : "text-gray-300"
                                            }
                                        />
                                    ))}
                                </div>

                                <span className="text-gray-500">
                                    ({product.ratting || 0} Rating)
                                </span>

                                <span className="flex items-center gap-1 text-green-600">
                                    <FaCheck />
                                    In Stock
                                </span>
                            </div>

                            <div className="my-5 border-t border-[#EAE5DA]" />

                            {/* Price */}
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="font-exo text-3xl font-bold text-[#FF4B5F]">
                                    ৳{currentPrice.toLocaleString("en-BD")}
                                </span>

                                {hasDiscount && (
                                    <>
                                        <span className="text-lg text-gray-400 line-through">
                                            ৳{Number(product.price).toLocaleString("en-BD")}
                                        </span>

                                        <span className="rounded-md bg-[#FFE5E7] px-2 py-1 text-xs font-semibold text-[#FF4B5F]">
                                            {discountPercentage}% OFF
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* Description */}
                            <p className="mt-4 text-sm leading-7 text-gray-500">
                                {product.short_description}
                            </p>

                            {/* Add To Cart */}
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className="mt-5 flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FF4B5F] px-5 text-sm font-semibold text-white transition duration-300 hover:bg-black"
                            >
                                <FaShoppingCart />
                                Add To Cart
                            </button>

                            {/* Product Actions */}
                            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-600">
                                <button className="flex items-center gap-1.5 hover:text-[#FF4B5F]">
                                    <FaRegCommentDots />
                                    Ask a Question
                                </button>

                                <button className="flex items-center gap-1.5 hover:text-[#FF4B5F]">
                                    <FaRegHeart />
                                    Add to wishlist
                                </button>

                                <button className="flex items-center gap-1.5 hover:text-[#FF4B5F]">
                                    <FaBalanceScale />
                                    Compare
                                </button>
                            </div>

                            {/* Secure Checkout */}
                            <div className="mt-6 rounded-xl border border-[#EAE5DA] bg-white p-4">
                                <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold text-gray-800">
                                    <FaShieldAlt className="text-green-600" />
                                    Guarantee Safe & Secure Checkout
                                </div>

                                <div className="flex flex-wrap items-center justify-center gap-2">
                                    {["VISA", "Mastercard", "AMEX", "DISCOVER", "PayPal", "G Pay"].map(
                                        (payment) => (
                                            <span
                                                key={payment}
                                                className="rounded border border-gray-200 px-2 py-1 text-[10px] font-bold text-gray-500"
                                            >
                                                {payment}
                                            </span>
                                        )
                                    )}
                                </div>
                            </div>

                            {/* Delivery Information */}
                            <div className="mt-5 grid grid-cols-1 gap-4 border-b border-[#EAE5DA] pb-5 sm:grid-cols-2">
                                <div className="flex items-center gap-2 text-xs text-gray-700">
                                    <FaTruck className="text-base text-[#FF4B5F]" />
                                    Free delivery over ৳1500
                                </div>

                                <div className="flex items-center gap-2 text-xs text-gray-700">
                                    <FaUndoAlt className="text-base text-[#FF4B5F]" />
                                    30 Days Return Period
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="mt-5 space-y-2 text-xs text-gray-500">
                                <p>
                                    <span className="font-semibold text-gray-800">
                                        Categories:
                                    </span>{" "}
                                    {product.product_type}
                                </p>

                                <p>
                                    <span className="font-semibold text-gray-800">
                                        Product:
                                    </span>{" "}
                                    {product.title}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Product Tabs */}
                    <div className="mt-14">
                        <div className="flex flex-wrap gap-7 border-b border-[#EAE5DA]">
                            <button className="border-b-2 border-[#FF4B5F] pb-3 text-sm font-semibold text-[#FF4B5F]">
                                Description
                            </button>

                            <button className="border-b-2 border-transparent pb-3 text-sm font-medium text-gray-500 hover:text-[#FF4B5F]">
                                Additional Information
                            </button>

                            <button className="border-b-2 border-transparent pb-3 text-sm font-medium text-gray-500 hover:text-[#FF4B5F]">
                                Reviews
                            </button>
                        </div>

                        <div className="py-7 text-sm leading-7 text-gray-500">
                            {product.short_description}
                        </div>
                    </div>
                </div>
            </div>

            {/* Swiper Responsive Styles */}
            <style jsx global>{`
                .product-thumbs-swiper {
                    width: 100%;
                    height: auto;
                }

                .product-thumbs-swiper .swiper-wrapper {
                    align-items: center;
                }

                .product-thumbs-swiper .swiper-slide {
                    width: 65px !important;
                    height: 65px !important;
                    flex-shrink: 0;
                    opacity: 0.65;
                    cursor: pointer;
                }

                .product-thumbs-swiper .swiper-slide-thumb-active {
                    opacity: 1;
                }

                .product-thumbs-swiper .swiper-slide-thumb-active .product-thumb-item {
                    border-color: #ff4b5f;
                }

                .product-main-swiper {
                    width: 100%;
                }

                @media (max-width: 639px) {
                    .product-thumbs-swiper {
                        height: 75px;
                        padding: 5px 0;
                    }

                    .product-thumbs-swiper .swiper-wrapper {
                        flex-direction: row;
                    }
                }

                @media (min-width: 640px) {
                    .product-thumbs-swiper {
                        width: 65px;
                        height: 400px;
                    }

                    .product-thumbs-swiper .swiper-wrapper {
                        flex-direction: column;
                    }
                }

                @media (min-width: 1024px) {
                    .product-thumbs-swiper {
                        height: 470px;
                    }
                }
            `}</style>
        </section>
    );
};

export default ProductDetailsPage;
