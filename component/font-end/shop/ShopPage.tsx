
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";

import { IProduct } from "@/types/product_type";
import { useCartStore } from "@/store/cartStore";

import {
    FaHeart,
    FaRegHeart,
    FaShoppingCart,
    FaCartPlus,
    FaSearch,
    FaFilter,
    FaTimes,
    FaRedo,
    FaChevronDown,
    FaSlidersH,

    FaArrowRight,
} from "react-icons/fa";

import { toast } from "react-toastify";
import { FaHouse } from "react-icons/fa6";

type ProductType = "all" | "regular" | "trendy_kids";
type SortType = "default" | "low-high" | "high-low";

export default function ShopPage() {
    const router = useRouter();

    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);

    // Filter States
    const [category, setCategory] = useState<ProductType>("all");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<SortType>("default");
    const [maxPrice, setMaxPrice] = useState(1000);
    const [showFilters, setShowFilters] = useState(false);

    // Zustand Store
    const {
        items,
        favorites,
        addToCart,
        removeFromCart,
        toggleFavorite,
    } = useCartStore((state) => state);

    // Fetch All Products
    useEffect(() => {
        const getProducts = async () => {
            try {
                const { data } = await axios.get("/api/products");

                if (data.status) {
                    setProducts(data.data);
                }
            } catch (error) {
                console.log("Products fetching error:", error);
                toast.error("Failed to load products!");
            } finally {
                setLoading(false);
            }
        };

        getProducts();
    }, []);

    // Maximum Product Price
    const highestPrice = useMemo(() => {
        if (products.length === 0) return 1000;

        return Math.max(
            ...products.map((product) =>
                Number(product.discount_price || product.price || 0)
            )
        );
    }, [products]);

    // Filter Products
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Category Filter
        if (category !== "all") {
            result = result.filter(
                (product) => product.product_type === category
            );
        }

        // Search Filter
        if (search.trim()) {
            result = result.filter((product) =>
                product.title
                    .toLowerCase()
                    .includes(search.toLowerCase().trim())
            );
        }

        // Price Filter
        result = result.filter((product) => {
            const price = Number(
                product.discount_price || product.price || 0
            );

            return price <= maxPrice;
        });

        // Sorting
        if (sort === "low-high") {
            result.sort(
                (a, b) =>
                    Number(a.discount_price || a.price) -
                    Number(b.discount_price || b.price)
            );
        } else if (sort === "high-low") {
            result.sort(
                (a, b) =>
                    Number(b.discount_price || b.price) -
                    Number(a.discount_price || a.price)
            );
        }

        return result;
    }, [products, category, search, sort, maxPrice]);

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

    // Reset All Filters
    const resetFilters = () => {
        setCategory("all");
        setSearch("");
        setSort("default");
        setMaxPrice(highestPrice);
    };

    // Loading Skeleton
    const ProductSkeleton = () => (
        <div className="overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea8685] sm:rounded-[15px]">
            <div className="aspect-square w-full animate-pulse bg-[#F5DCD5]" />

            <div className="m-[6px] rounded-[10px] bg-[#FFF6E8] p-[10px] sm:m-[12px] sm:p-[15px]">
                <div className="mb-3 h-4 w-[85%] animate-pulse rounded-md bg-[#F5DCD5]" />
                <div className="h-4 w-[45%] animate-pulse rounded-md bg-[#F5DCD5]" />
            </div>
        </div>
    );

    return (
        <section className="shop-page min-h-screen bg-[#FFFCF5] pb-[35px]">

            {/* Shop Header */}
            <div className="relative overflow-hidden bg-[#FFF6E8] pt-[125px] pb-[55px] sm:pt-[145px] sm:pb-[75px] md:pb-[90px]">

                {/* Background Decorations */}
                <div className="pointer-events-none absolute -top-20 -right-20 h-[250px] w-[250px] rounded-full bg-[#FFDBD7]/50 blur-[2px]" />

                <div className="pointer-events-none absolute bottom-0 left-0 h-[180px] w-[180px] rounded-full bg-[#FFDBD7]/30 blur-[3px]" />

                <div className="relative z-10 mx-auto w-[90%] max-w-[1410px] text-center">

                    {/* Breadcrumb */}
                    <div className="mb-5 flex items-center justify-center gap-2 text-[12px] font-medium text-gray-500 sm:text-[14px]">
                        <Link
                            href="/"
                            className="flex items-center gap-2 transition hover:text-[#FF4B5F]"
                        >
                            <FaHouse className="text-[11px]" />
                            Home
                        </Link>

                        <FaArrowRight className="text-[9px] text-[#FF4B5F]" />

                        <span className="font-semibold text-[#FF4B5F]">
                            Shop
                        </span>
                    </div>

                    <p className="font-amatic text-[27px] font-bold tracking-[2px] text-[#FF4B5F] sm:text-[32px] md:text-[36px]">
                        WELCOME TO GUZAL KIDS
                    </p>

                    <h1 className="mt-2 font-exo text-[36px] font-bold leading-tight text-[#003B29] sm:text-[48px] md:text-[60px]">
                        Explore Our Collection
                    </h1>

                    <p className="mx-auto mt-4 max-w-[600px] text-[13px] leading-6 text-gray-500 sm:text-[15px] sm:leading-7">
                        Discover our beautiful collection of products made with
                        love, comfort and care for your little ones.
                    </p>

                    <div className="mx-auto mt-6 h-[4px] w-[65px] rounded-full bg-[#FF4B5F]" />

                </div>
            </div>

            {/* Main Container */}
            <div className="mx-auto mt-[35px] w-[90%] max-w-[1410px] sm:mt-[50px]">

                {/* Top Toolbar */}
                <div className="mb-[25px] flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-white p-[12px] shadow-sm sm:p-[18px]">

                    <div>
                        <h2 className="font-exo text-[17px] font-bold sm:text-[20px]">
                            All Products
                        </h2>

                        <p className="mt-1 text-[12px] text-gray-500 sm:text-[14px]">
                            {loading
                                ? "Loading products..."
                                : `${filteredProducts.length} products found`}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">

                        {/* Mobile Filter Button */}
                        <button
                            type="button"
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 rounded-[8px] bg-[#FFF6E8] px-3 py-[10px] text-[12px] font-semibold text-[#FF4B5F] transition hover:bg-[#FF4B5F] hover:text-white md:hidden"
                        >
                            <FaFilter />
                            Filters
                        </button>

                        {/* Sorting */}
                        <div className="relative">
                            <select
                                value={sort}
                                onChange={(e) =>
                                    setSort(e.target.value as SortType)
                                }
                                className="appearance-none rounded-[8px] border border-gray-200 bg-white py-[10px] pr-8 pl-3 text-[12px] outline-none focus:border-[#FF4B5F] sm:text-[13px]"
                            >
                                <option value="default">Default Sorting</option>
                                <option value="low-high">Price: Low to High</option>
                                <option value="high-low">Price: High to Low</option>
                            </select>

                            <FaChevronDown className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] text-gray-500" />
                        </div>

                    </div>

                </div>

                {/* Sidebar + Products */}
                <div className="grid grid-cols-1 gap-[25px] md:grid-cols-4 lg:gap-[30px]">

                    {/* Filter Sidebar */}
                    <aside
                        className={`${showFilters ? "block" : "hidden"
                            } h-fit rounded-[15px] bg-white p-[18px] shadow-[0_5px_20px_#ea868530] md:sticky md:top-[100px] md:block md:p-[20px]`}
                    >

                        {/* Filter Heading */}
                        <div className="mb-[22px] flex items-center justify-between">

                            <h3 className="flex items-center gap-2 font-exo text-[21px] font-bold">
                                <FaSlidersH className="text-[#FF4B5F]" />
                                Filters
                            </h3>

                            <button
                                type="button"
                                onClick={() => setShowFilters(false)}
                                className="text-gray-500 hover:text-[#FF4B5F] md:hidden"
                            >
                                <FaTimes />
                            </button>

                        </div>

                        {/* Search */}
                        <div className="mb-[25px]">

                            <h4 className="mb-3 text-[15px] font-bold">
                                Search Products
                            </h4>

                            <div className="relative">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                    placeholder="Search products..."
                                    className="w-full rounded-[8px] border border-gray-200 bg-[#FFFCF5] py-[11px] pr-9 pl-3 text-[13px] outline-none transition focus:border-[#FF4B5F]"
                                />

                                <FaSearch className="absolute top-1/2 right-3 -translate-y-1/2 text-[13px] text-gray-400" />
                            </div>

                        </div>

                        <div className="mb-[22px] h-px bg-gray-100" />

                        {/* Category Filter */}
                        <div className="mb-[25px]">

                            <h4 className="mb-3 text-[15px] font-bold">
                                Categories
                            </h4>

                            <div className="space-y-3">

                                {[
                                    {
                                        label: "All Products",
                                        value: "all",
                                    },
                                    {
                                        label: "Regular Products",
                                        value: "regular",
                                    },
                                    {
                                        label: "Trendy Kids",
                                        value: "trendy_kids",
                                    },
                                ].map((item) => (
                                    <label
                                        key={item.value}
                                        className="flex cursor-pointer items-center justify-between text-[13px] text-gray-600 transition hover:text-[#FF4B5F]"
                                    >
                                        <span>{item.label}</span>

                                        <input
                                            type="radio"
                                            name="category"
                                            value={item.value}
                                            checked={category === item.value}
                                            onChange={() =>
                                                setCategory(
                                                    item.value as ProductType
                                                )
                                            }
                                            className="h-4 w-4 accent-[#FF4B5F]"
                                        />
                                    </label>
                                ))}

                            </div>

                        </div>

                        <div className="mb-[22px] h-px bg-gray-100" />

                        {/* Price Filter */}
                        <div className="mb-[25px]">

                            <h4 className="mb-3 text-[15px] font-bold">
                                Filter By Price
                            </h4>

                            <input
                                type="range"
                                min={0}
                                max={highestPrice || 1000}
                                value={Math.min(maxPrice, highestPrice || 1000)}
                                onChange={(e) =>
                                    setMaxPrice(Number(e.target.value))
                                }
                                className="h-[5px] w-full cursor-pointer appearance-none rounded-full bg-[#FFDBD7] accent-[#FF4B5F]"
                            />

                            <div className="mt-3 flex items-center justify-between text-[12px]">
                                <span className="text-gray-500">
                                    Price: $0 - ${maxPrice}
                                </span>

                                <span className="font-bold text-[#FF4B5F]">
                                    ${maxPrice}
                                </span>
                            </div>

                        </div>

                        <div className="mb-[22px] h-px bg-gray-100" />

                        {/* Reset Filters */}
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#FF4B5F] py-[11px] text-[13px] font-semibold text-white transition duration-300 hover:bg-black"
                        >
                            <FaRedo className="text-[11px]" />
                            Reset Filters
                        </button>

                    </aside>

                    {/* Product Area */}
                    <div className="md:col-span-3">

                        {loading ? (

                            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                                {Array.from({ length: 9 }).map((_, index) => (
                                    <ProductSkeleton key={index} />
                                ))}
                            </div>

                        ) : filteredProducts.length > 0 ? (

                            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">

                                {filteredProducts.map((product) => {
                                    const isAddedToCart = items.some(
                                        (item) =>
                                            item.product.id === product.id
                                    );

                                    const isFavorite = favorites.some(
                                        (item) => item.id === product.id
                                    );

                                    return (
                                        <div
                                            key={product.id}
                                            onClick={() =>
                                                router.push(
                                                    `/product-details/${product.slug}`
                                                )
                                            }
                                            className="group mb-[10px] cursor-pointer overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea868530] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_8px_25px_#ea868560] sm:mb-[20px] sm:rounded-[15px]"
                                        >

                                            {/* Product Image */}
                                            <div className="relative overflow-hidden">

                                                <Link
                                                    href={`/product-details/${product.slug}`}
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                    className="block"
                                                >
                                                    <Image
                                                        src={product.main_image}
                                                        alt={product.title}
                                                        width={400}
                                                        height={400}
                                                        className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-110"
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
                                                    className={`absolute top-2 right-2 z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110 sm:top-3 sm:right-3 sm:h-[38px] sm:w-[38px] ${isFavorite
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
                                            <div className="m-[6px] rounded-[10px] bg-[#FFF6E8] sm:m-[12px] sm:rounded-[15px]">

                                                <Link
                                                    href={`/product-details/${product.slug}`}
                                                    onClick={(e) =>
                                                        e.stopPropagation()
                                                    }
                                                    className="no-underline"
                                                >
                                                    <h3 className="truncate px-[10px] pt-[10px] pb-[7px] text-[13px] font-medium transition-colors hover:text-[#FF4B5F] sm:min-h-[65px] sm:px-[15px] sm:pt-[15px] sm:text-[18px]">
                                                        {product.title}
                                                    </h3>
                                                </Link>

                                                <div className="flex items-center justify-between gap-1 px-[10px] pb-[10px] sm:px-[15px] sm:pb-[15px]">

                                                    {/* Price */}
                                                    <div className="flex min-w-0 flex-wrap items-center gap-1 sm:gap-2">

                                                        <span className="text-[14px] font-bold text-[#FF4B5F] sm:text-[22px]">
                                                            ${product.discount_price}
                                                        </span>

                                                        <span className="text-[10px] text-gray-400 line-through sm:text-[14px]">
                                                            ${product.price}
                                                        </span>

                                                    </div>

                                                    {/* Cart Button */}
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
                                                        className={`flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-[8px] text-white transition-all sm:h-[38px] sm:w-[38px] ${isAddedToCart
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
                                })}

                            </div>

                        ) : (

                            /* Empty State */
                            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[15px] bg-white px-5 text-center shadow-sm">

                                <div className="mb-4 flex h-[75px] w-[75px] items-center justify-center rounded-full bg-[#FFF6E8]">
                                    <FaSearch className="text-[28px] text-[#FF4B5F]" />
                                </div>

                                <h3 className="font-exo text-[22px] font-bold">
                                    No Products Found!
                                </h3>

                                <p className="mt-2 max-w-[350px] text-[13px] leading-6 text-gray-500">
                                    Sorry, we couldn't find any products
                                    matching your filters.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-5 rounded-[25px] bg-[#FF4B5F] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-black"
                                >
                                    Show All Products
                                </button>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </section>
    );
}
