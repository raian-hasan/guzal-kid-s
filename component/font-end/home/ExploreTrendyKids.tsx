
"use client";

import { useCartStore } from "@/store/cartStore";
import { IProduct } from "@/types/product_type";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
    FaCartPlus,
    FaShoppingCart,
    FaHeart,
    FaRegHeart,
} from "react-icons/fa";
import { FaSquareArrowUpRight } from "react-icons/fa6";
import { toast } from "react-toastify";

export default function ExploreTrendyKids() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);

    const router = useRouter();

    const {
        addToCart,
        removeFromCart,
        items,
        favorites,
        toggleFavorite,
    } = useCartStore((state) => state);

    // Add / Remove Cart
    const handleAddToCart = (product: IProduct) => {
        const isAddedToCart = items.some(
            (item) => item.product.id === product.id
        );

        if (isAddedToCart) {
            removeFromCart(product.id);
            toast.error("Product removed from cart!");
        } else {
            addToCart(product);
            toast.success("Product added to cart!");
        }
    };

    // Add / Remove Favorite
    const handleToggleFavorite = (product: IProduct) => {
        const isFavorite = favorites.some(
            (item) => item.id === product.id
        );

        toggleFavorite(product);

        if (isFavorite) {
            toast.info("Product removed from favorites!");
        } else {
            toast.success("Product added to favorites!");
        }
    };

    // Fetch Products
    useEffect(() => {
        const getProducts = async () => {
            try {
                const { data } = await axios.get(
                    "/api/products?type=trendy_kids"
                );

                if (data.status) {
                    setProducts(data.data);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        getProducts();
    }, []);

    return (
        <section className="explore-trendy-kids py-[40px] sm:py-[50px] md:py-[60px]">

            {/* Title */}
            <div className="title-two mx-auto w-[90%] max-w-[1410px]">

                <h4 className="pt-[30px] text-center font-amatic text-[24px] font-bold text-[#FF4B5F] sm:pt-[40px] sm:text-[28px] md:pt-[50px] md:text-[32px]">
                    Shop the Favorites
                </h4>

                <h2 className="mb-[30px] text-center font-exo text-[36px] font-bold sm:text-[48px] md:mb-[45px] md:text-[62px]">
                    Our Most-Loved Products
                </h2>

            </div>

            {/* Products */}
            <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">

                {/* Big Offer Card */}
                <div className="col-span-2 mb-[15px] flex min-h-[230px] flex-col justify-center overflow-hidden rounded-[15px] bg-[url('/offer-photo.png')] bg-cover bg-center bg-no-repeat px-[20px] py-[30px] shadow-[0_5px_20px_#ea8685] sm:mb-[25px] sm:min-h-[280px] sm:px-[30px] md:min-h-[320px] md:px-[40px] lg:pl-[50px]">

                    <h2 className="pb-[15px] font-exo text-[30px] font-bold text-white sm:text-[38px] md:text-[44px] lg:text-[48px]">
                        Enjoy{" "}
                        <span className="text-[42px] text-[#FFF73D] sm:text-[52px] md:text-[58px] lg:text-[62px]">
                            20%
                        </span>
                        {" "}Off!
                        <br />
                        Sip, Save, Smile
                    </h2>

                    <Link
                        href="/shop"
                        className="inline-flex w-fit items-center gap-[10px] rounded-[25px] bg-[#FF4B5F] px-[15px] py-[10px] text-white no-underline transition-colors duration-300 hover:bg-black sm:px-[18px] sm:py-[11px]"
                    >
                        Shop Now
                        <FaSquareArrowUpRight />
                    </Link>

                </div>

                {/* Product Skeleton Cards */}
                {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className="product mb-[15px] overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea8685] sm:mb-[25px] sm:rounded-[15px]"
                        >

                            {/* Image Skeleton */}
                            <div className="aspect-square w-full animate-pulse bg-white" />

                            <div className="p-title m-[6px] rounded-[10px] bg-[#FFF6E8] sm:m-[12px] sm:rounded-[15px]">

                                {/* Title Skeleton */}
                                <div className="space-y-2 px-[10px] pt-[9px] pb-[5px] sm:min-h-[75px] sm:px-[15px] sm:pt-[15px] sm:pb-[5px]">
                                    <div className="h-3 w-[85%] animate-pulse rounded-md bg-[#F5DCD5] sm:h-4" />
                                    <div className="h-3 w-[65%] animate-pulse rounded-md bg-[#F5DCD5] sm:h-4" />
                                </div>

                                {/* Price & Cart Skeleton */}
                                <div className="flex items-center justify-between gap-[4px] px-[10px] pb-[9px] sm:px-[15px] sm:pb-[15px]">

                                    <div className="flex items-center gap-[8px]">
                                        <div className="h-4 w-12 animate-pulse rounded-md bg-[#F5DCD5] sm:h-6 sm:w-16" />
                                        <div className="h-3 w-9 animate-pulse rounded-md bg-[#F5DCD5] sm:h-4 sm:w-12" />
                                    </div>

                                    <div className="h-[29px] w-[29px] shrink-0 animate-pulse rounded-[8px] bg-[#F5DCD5] sm:h-[38px] sm:w-[38px]" />

                                </div>

                            </div>

                        </div>
                    ))
                ) : (
                    products.map((product) => {
                        const isAddedToCart = items.some(
                            (item) => item.product.id === product.id
                        );

                        const isFavorite = favorites.some(
                            (item) => item.id === product.id
                        );

                        return (
                            <div
                                onClick={() =>
                                    router.push(
                                        `/product-details/${product.slug}`
                                    )
                                }
                                key={product.id}
                                className="product mb-[15px] overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea8685] transition-transform duration-300 hover:-translate-y-[5px] sm:mb-[25px] sm:rounded-[15px]"
                            >

                                {/* Product Image */}
                                <div className="relative overflow-hidden">

                                    <Link
                                        href={`/product-details/${product.slug}`}
                                        className="block"
                                    >
                                        <Image
                                            src={product.main_image}
                                            alt={product.title}
                                            width={400}
                                            height={400}
                                            className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                    </Link>

                                    {/* Favorite Button */}
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleToggleFavorite(product);
                                        }}
                                        aria-label={
                                            isFavorite
                                                ? "Remove from favorites"
                                                : "Add to favorites"
                                        }
                                        title={
                                            isFavorite
                                                ? "Remove from favorites"
                                                : "Add to favorites"
                                        }
                                        className={`absolute top-[8px] right-[8px] z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 hover:scale-110 sm:top-[12px] sm:right-[12px] sm:h-[38px] sm:w-[38px] ${isFavorite
                                                ? "text-[#FF4B5F]"
                                                : "text-gray-500 hover:text-[#FF4B5F]"
                                            }`}
                                    >
                                        {isFavorite ? (
                                            <FaHeart className="text-[15px] sm:text-[18px]" />
                                        ) : (
                                            <FaRegHeart className="text-[15px] sm:text-[18px]" />
                                        )}
                                    </button>

                                </div>

                                {/* Product Info */}
                                <div className="p-title m-[6px] rounded-[10px] bg-[#FFF6E8] sm:m-[12px] sm:rounded-[15px]">

                                    <Link
                                        href={`/product-details/${product.slug}`}
                                        className="no-underline"
                                    >
                                        <h3 className="block truncate px-[10px] pt-[9px] pb-[5px] text-[14px] leading-[1.4] font-medium transition-colors duration-300 hover:text-[#FF4B5F] sm:min-h-[75px] sm:px-[15px] sm:pt-[15px] sm:pb-[5px] sm:text-[20px]">
                                            {product.title}
                                        </h3>
                                    </Link>

                                    <div className="flex items-center justify-between gap-[4px] px-[10px] pb-[9px] sm:px-[15px] sm:pb-[15px]">

                                        {/* Price */}
                                        <div className="flex min-w-0 flex-wrap items-center gap-[4px] sm:gap-[8px]">
                                            <span className="text-[15px] font-semibold text-[#FF4B5F] sm:text-[24px]">
                                                ${product.discount_price}
                                            </span>

                                            <span className="text-[10px] font-medium text-gray-400 line-through sm:text-[15px]">
                                                ${product.price}
                                            </span>
                                        </div>

                                        {/* Add / Remove Cart */}
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                handleAddToCart(product);
                                            }}
                                            aria-label={
                                                isAddedToCart
                                                    ? "Remove from cart"
                                                    : "Add to cart"
                                            }
                                            className={`flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-[8px] text-white transition-colors duration-300 sm:h-[38px] sm:w-[38px] ${isAddedToCart
                                                    ? "bg-green-500 hover:bg-green-600"
                                                    : "bg-[#FF4B5F] hover:bg-black"
                                                }`}
                                        >
                                            {isAddedToCart ? (
                                                <FaCartPlus className="text-[12px] sm:text-[16px]" />
                                            ) : (
                                                <FaShoppingCart className="text-[12px] sm:text-[16px]" />
                                            )}
                                        </button>

                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}

                {/* Small Offer Card */}
                <div className="another mb-[15px] flex min-h-[200px] flex-col justify-center overflow-hidden rounded-[15px] bg-[url('/offer-photo2.png')] bg-cover bg-center bg-no-repeat px-[15px] py-[20px] shadow-[0_5px_20px_#ea8685] sm:mb-[25px] sm:min-h-[250px] sm:px-[20px] md:min-h-[280px] md:px-[25px]">

                    <h2 className="font-exo text-[20px] font-medium sm:text-[26px] md:text-[28px] lg:text-[30px]">
                        <span className="text-[32px] font-medium text-[#FF4B5F] sm:text-[38px] md:text-[40px] lg:text-[42px]">
                            48%
                        </span>
                        {" "}Off Now!
                        <br />
                        A Sweet Deal for
                        <br />
                        Sweet Kids...
                    </h2>

                    <Link
                        href="/shop"
                        className="mt-[15px] inline-flex w-fit items-center gap-[8px] rounded-[25px] bg-[#FF4B5F] px-[14px] py-[9px] text-[13px] text-white no-underline transition-colors duration-300 hover:bg-black sm:text-[15px]"
                    >
                        Shop Now
                        <FaSquareArrowUpRight />
                    </Link>

                </div>

            </div>
        </section>
    );
}
