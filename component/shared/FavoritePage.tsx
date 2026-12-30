/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { toast } from "react-toastify";

import {
    FaHeart,
    FaRegHeart,
    FaShoppingCart,
    FaCartPlus,
    FaArrowLeft,
    FaTrashAlt,
} from "react-icons/fa";

export default function FavoritePage() {
    const [mounted, setMounted] = useState(false);

    const favorites = useCartStore((state) => state.favorites);
    const items = useCartStore((state) => state.items);

    const removeFromFavorite = useCartStore(
        (state) => state.removeFromFavorite
    );

    const addToCart = useCartStore((state) => state.addToCart);
    const removeFromCart = useCartStore((state) => state.removeFromCart);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Remove From Zustand Favorite Store
    const handleRemoveFavorite = (id: number) => {
        removeFromFavorite(id);
        toast.success("Product removed from favorites!");
    };

    // Add / Remove Cart
    const handleAddToCart = (
        product: (typeof favorites)[number]
    ) => {
        const isAdded = items.some(
            (item) => item.product.id === product.id
        );

        if (isAdded) {
            removeFromCart(product.id);
            toast.error("Product removed from cart!");
        } else {
            addToCart(product);
            toast.success("Product added to cart!");
        }
    };

    if (!mounted) {
        return (
            <section className="flex min-h-[60vh] items-center justify-center bg-[#FFFCF5]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FFDBD7] border-t-[#FF4B5F]" />
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFFCF5]">

            {/* Favorite Banner */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#FFE5E7] via-[#FFF1ED] to-[#FFF5E8] px-4 py-16 sm:px-8 lg:px-14">
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#FF4B5F]/10" />

                <div className="relative mx-auto max-w-[1400px] pt-[80px]">
                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#FF4B5F] shadow-sm">
                            <FaHeart className="text-xl" />
                        </div>

                        <div>
                            <h1 className="font-exo text-3xl font-bold text-gray-900 sm:text-4xl">
                                My Favorites
                            </h1>

                            <p className="mt-1 text-sm text-gray-600">
                                Your favorite products are waiting for you!
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500">
                        <Link href="/" className="hover:text-[#FF4B5F]">
                            Home
                        </Link>

                        <span>/</span>

                        <span className="text-[#FF4B5F]">
                            My Favorites
                        </span>
                    </div>
                </div>
            </div>

            {/* Favorite Products */}
            <div className="px-4 py-10 sm:px-8 lg:px-14 xl:px-20">
                <div className="mx-auto max-w-[1400px]">

                    {/* Section Header */}
                    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="font-exo text-xl font-bold text-gray-900 sm:text-2xl">
                                Favorite Products
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                {favorites.length}{" "}
                                {favorites.length === 1
                                    ? "Product"
                                    : "Products"}{" "}
                                in your wishlist
                            </p>
                        </div>

                        <Link
                            href="/shop"
                            className="flex items-center gap-2 rounded-full border border-[#FF4B5F] px-4 py-2 text-xs font-semibold text-[#FF4B5F] transition hover:bg-[#FF4B5F] hover:text-white"
                        >
                            <FaArrowLeft />
                            Continue Shopping
                        </Link>
                    </div>

                    {/* Empty Favorite */}
                    {favorites.length === 0 ? (
                        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#F2C9C9] bg-white px-5 text-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#FFE5E7] text-[#FF4B5F]">
                                <FaRegHeart className="text-3xl" />
                            </div>

                            <h3 className="mt-5 font-exo text-xl font-bold text-gray-900">
                                Your Wishlist is Empty!
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                You haven't added any products to your
                                favorites yet. Explore our collection and
                                find something special!
                            </p>

                            <Link
                                href="/shop"
                                className="mt-6 rounded-full bg-[#FF4B5F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
                            >
                                Explore Products
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

                            {favorites.map((product) => {
                                const isAddedToCart = items.some(
                                    (item) =>
                                        item.product.id === product.id
                                );

                                return (
                                    <div
                                        key={product.id}
                                        className="group overflow-hidden rounded-xl bg-white shadow-[0_5px_20px_#ea8685] transition duration-300 hover:-translate-y-1 sm:rounded-2xl"
                                    >
                                        {/* Product Image */}
                                        <div className="relative overflow-hidden bg-[#FFF6E8]">
                                            <Link
                                                href={`/product-details/${product.slug}`}
                                            >
                                                <Image
                                                    src={product.main_image}
                                                    alt={product.title}
                                                    width={400}
                                                    height={400}
                                                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                                                />
                                            </Link>

                                            {/* Remove Favorite */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveFavorite(product.id)
                                                }
                                                aria-label="Remove from favorites"
                                                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#FF4B5F] shadow-md transition hover:scale-110 hover:bg-[#FF4B5F] hover:text-white sm:right-3 sm:top-3 sm:h-10 sm:w-10"
                                            >
                                                <FaHeart className="text-sm sm:text-base" />
                                            </button>
                                        </div>

                                        {/* Product Information */}
                                        <div className="p-2 sm:p-3">
                                            <Link
                                                href={`/product-details/${product.slug}`}
                                            >
                                                <h3 className="truncate font-exo text-sm font-semibold text-gray-900 transition hover:text-[#FF4B5F] sm:text-lg">
                                                    {product.title}
                                                </h3>
                                            </Link>

                                            {/* Price */}
                                            <div className="mt-2 flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-bold text-[#FF4B5F] sm:text-xl">
                                                    ৳{Number(
                                                        product.discount_price || product.price
                                                    ).toLocaleString("en-BD")}
                                                </span>

                                                {Number(product.discount_price) > 0 &&
                                                    Number(product.discount_price) <
                                                    Number(product.price) && (
                                                        <span className="text-[10px] text-gray-400 line-through sm:text-sm">
                                                            ৳{Number(
                                                                product.price
                                                            ).toLocaleString("en-BD")}
                                                        </span>
                                                    )}
                                            </div>

                                            {/* Add / Remove Cart */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleAddToCart(product)
                                                }
                                                className={`mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-lg text-[11px] font-semibold text-white transition sm:h-11 sm:text-sm ${isAddedToCart
                                                    ? "bg-green-500 hover:bg-green-600"
                                                    : "bg-[#FF4B5F] hover:bg-black"
                                                    }`}
                                            >
                                                {isAddedToCart ? (
                                                    <>
                                                        <FaCartPlus />
                                                        Remove From Cart
                                                    </>
                                                ) : (
                                                    <>
                                                        <FaShoppingCart />
                                                        Add To Cart
                                                    </>
                                                )}
                                            </button>

                                            {/* Remove Favorite */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveFavorite(product.id)
                                                }
                                                className="mt-2 flex w-full items-center justify-center gap-1 py-1 text-[10px] font-medium text-gray-400 transition hover:text-[#FF4B5F] sm:text-xs"
                                            >
                                                <FaTrashAlt />
                                                Remove Favorite
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
