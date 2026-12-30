
/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    FaBars,
    FaTimes,
    FaShoppingCart,
    FaTachometerAlt,
    FaHeart,
    FaSearch,
    FaMinus,
    FaPlus,
    FaTrash,
} from "react-icons/fa";
import { FiLoader, FiX } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";

interface SearchProduct {
    id: number;
    title: string;
    slug: string;
    price: number;
    discount_price: number;
    main_image: string;
}

export default function Header() {
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Live Search States
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<SearchProduct[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const searchRef = useRef<HTMLDivElement>(null);

    // Zustand Cart Store
    const items = useCartStore((state) => state.items);
    const favorites = useCartStore((state) => state.favorites);
    const removeFromCart = useCartStore((state) => state.removeFromCart);
    const updateQuantity = useCartStore((state) => state.updateQuantity);

    // Detect Scroll Position
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Hydrate Zustand Store
    useEffect(() => {
        useCartStore.persist.rehydrate();
    }, []);

    // Live Product Search
    useEffect(() => {
        const search = searchTerm.trim();

        if (!search) {
            const timer = setTimeout(() => {
                setSearchResults([]);
                setSearchLoading(false);
            }, 0);

            return () => clearTimeout(timer);
        }

        const controller = new AbortController();

        const timer = setTimeout(async () => {
            try {
                setSearchLoading(true);

                const response = await fetch(
                    `/api/products?search=${encodeURIComponent(search)}`,
                    {
                        method: "GET",
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(result.message || "Search failed");
                }

                setSearchResults(result.data || []);
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Product Search Error:", error);
                    setSearchResults([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setSearchLoading(false);
                }
            }
        }, 400);

        return () => {
            clearTimeout(timer);
            controller.abort();
        };
    }, [searchTerm]);

    // Close Search Dropdown on Outside Click
    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    // Cart Items
    const cartItems = items;

    // Cart Total Quantity
    const totalQuantity = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Cart Total Price
    const totalPrice = cartItems.reduce(
        (total, item) =>
            total +
            (item.product.discount_price || item.product.price) *
            item.quantity,
        0
    );

    // Favorite Total Quantity
    const totalFavorites = favorites.length;

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/shop" },
        { name: "Blog", href: "/blog" },
        // { name: "Pages", href: "/pages" },
        { name: "Contact", href: "/contact" },
    ];

    // Active Navigation
    const isActiveLink = (href: string) => {
        return pathname === href;
    };

    const closeMenu = () => setMenuOpen(false);
    const closeCart = () => setCartOpen(false);

    // Clear Search
    const clearSearch = () => {
        setSearchTerm("");
        setSearchResults([]);
        setSearchOpen(false);
    };

    return (
        <>
            <header className="header">
                <div
                    className={`container fixed left-1/2 z-[40] mx-auto grid -translate-x-1/2 grid-cols-[1fr_auto] items-center gap-y-2 bg-white shadow-sm transition-all duration-500 ease-in-out sm:grid-cols-[1fr_auto] md:grid-cols-[15%_1fr_auto] md:justify-between ${scrolled
                            ? "top-0 w-full max-w-none rounded-none px-6 py-3 sm:px-10 md:px-16 lg:px-24 xl:px-32"
                            : "top-[3%] w-[90%] max-w-[1410px] rounded-[50px] px-4 py-3 sm:px-6"
                        }`}
                >
                    {/* Logo */}
                    <div
                        className={`transition-all duration-500 ${scrolled ? "pl-0" : "pl-2 sm:pl-4 md:pl-10"
                            }`}
                    >
                        <Link href="/" className="no-underline">
                            <Image
                                src="/logo.jpg"
                                alt="Guzal Kids Logo"
                                width={120}
                                height={60}
                                priority
                                className="h-auto w-[85px] object-contain sm:w-[110px]"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:block">
                        <ul className="m-0 flex list-none flex-wrap justify-center p-0 text-sm font-medium sm:text-base">
                            {navLinks.map((link) => (
                                <li
                                    key={link.name}
                                    className={`px-2 transition-all duration-300 sm:px-5 ${isActiveLink(link.href)
                                            ? "text-[#FF4B5F]"
                                            : "hover:text-[#FF4B5F]"
                                        }`}
                                >
                                    <Link
                                        href={link.href}
                                        aria-current={
                                            isActiveLink(link.href)
                                                ? "page"
                                                : undefined
                                        }
                                        className={`font-medium no-underline ${isActiveLink(link.href)
                                                ? "text-[#FF4B5F]"
                                                : "text-inherit"
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Right Side */}
                    <div className="flex items-center justify-self-end gap-2">

                        {/* Live Search */}
                        <div
                            ref={searchRef}
                            className="relative mr-2 hidden h-[42px] w-[140px] sm:w-[190px] md:mr-6 md:block md:w-[220px]"
                        >
                            <form
                                onSubmit={(e) => e.preventDefault()}
                                className="flex h-full w-full items-center gap-1 rounded-full border border-[#F5E5E3] bg-[#FFF9F8] p-[3px]"
                            >
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setSearchOpen(true);
                                    }}
                                    onFocus={() => setSearchOpen(true)}
                                    placeholder="Search..."
                                    autoComplete="off"
                                    className="h-full min-w-0 flex-1 rounded-full bg-transparent px-3 text-xs text-[#222222] outline-none placeholder:text-gray-400 sm:text-sm"
                                />

                                {searchTerm ? (
                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        aria-label="Clear search"
                                        className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-gray-500 transition hover:text-[#FF4B5F]"
                                    >
                                        <FiX size={17} />
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        aria-label="Search products"
                                        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#FF4B5F] text-white transition-colors duration-300 hover:bg-black"
                                    >
                                        <FaSearch />
                                    </button>
                                )}
                            </form>

                            {/* Search Results Dropdown */}
                            {searchOpen && searchTerm.trim() && (
                                <div className="absolute left-0 top-[calc(100%+10px)] z-[100] max-h-[420px] w-[280px] overflow-hidden rounded-xl border border-[#F5E5E3] bg-white shadow-xl sm:w-[320px] md:left-auto md:right-0">

                                    {/* Search Header */}
                                    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                                        <p className="text-sm font-semibold text-gray-800">
                                            Search Results
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setSearchOpen(false)}
                                            aria-label="Close search results"
                                            className="text-gray-400 transition hover:text-[#FF4B5F]"
                                        >
                                            <FaTimes size={13} />
                                        </button>
                                    </div>

                                    {/* Loading */}
                                    {searchLoading ? (
                                        <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-500">
                                            <FiLoader className="animate-spin text-[#FF4B5F]" size={18} />
                                            Searching products...
                                        </div>
                                    ) : searchResults.length > 0 ? (
                                        <div className="max-h-[350px] overflow-y-auto">
                                            {searchResults.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={`/product/${product.slug}`}
                                                    onClick={clearSearch}
                                                    className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 transition hover:bg-[#FFF7F6]"
                                                >
                                                    {/* Product Image */}
                                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                        <Image
                                                            src={product.main_image}
                                                            alt={product.title}
                                                            fill
                                                            sizes="56px"
                                                            className="object-cover"
                                                        />
                                                    </div>

                                                    {/* Product Info */}
                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="line-clamp-2 text-sm font-medium text-gray-800 transition hover:text-[#FF4B5F]">
                                                            {product.title}
                                                        </h3>

                                                        <div className="mt-1 flex items-center gap-2">
                                                            <span className="text-sm font-bold text-[#FF4B5F]">
                                                                ৳{product.discount_price || product.price}
                                                            </span>

                                                            {product.discount_price > 0 &&
                                                                product.discount_price < product.price && (
                                                                    <span className="text-xs text-gray-400 line-through">
                                                                        ৳{product.price}
                                                                    </span>
                                                                )}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="px-4 py-10 text-center">
                                            <FaSearch className="mx-auto mb-3 text-2xl text-gray-300" />

                                            <p className="text-sm font-semibold text-gray-700">
                                                No products found
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Try searching with another product name.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Favorite Button */}
                        <Link
                            href="/favorite"
                            aria-label={`Favorite (${totalFavorites} products)`}
                            title="My Favorites"
                            className="relative inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:bg-[#FF4B5F]"
                        >
                            <FaHeart />

                            {/* Favorite Count */}
                            {totalFavorites > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-[#FF4B5F] px-1 text-[10px] font-bold text-white">
                                    {totalFavorites > 99 ? "99+" : totalFavorites}
                                </span>
                            )}
                        </Link>

                        {/* Cart Button - Mobile */}
                        <button
                            type="button"
                            onClick={() => {
                                setCartOpen(true);
                                closeMenu();
                            }}
                            aria-label="Open cart"
                            className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:bg-[#FF4B5F] md:hidden"
                        >
                            <FaShoppingCart />
                        </button>

                        {/* Cart Button - Tablet & Desktop */}
                        <button
                            type="button"
                            onClick={() => {
                                setCartOpen(true);
                                closeMenu();
                            }}
                            aria-label="Open cart"
                            className="hidden h-[52px] items-center gap-3 rounded-full bg-[#FF4B5F] pl-7 pr-0 text-white transition-all duration-300 hover:bg-[#ff354d] md:flex"
                        >
                            <span className="whitespace-nowrap text-[13px] font-semibold">
                                Cart:
                                <span className="ml-1.5 font-bold text-black">
                                    {cartItems.length}
                                </span>
                                <span className="ml-1 text-white/80">
                                    Items
                                </span>
                            </span>

                            <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-black text-white">
                                <FaShoppingCart className="text-[17px]" />
                            </span>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle navigation"
                            aria-expanded={menuOpen}
                            className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-black text-white transition-all duration-300 hover:bg-[#FF4B5F] md:hidden"
                        >
                            {menuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </header>

            {/* ================= MOBILE SLIDE MENU ================= */}

            {/* Menu Overlay */}
            <div
                onClick={closeMenu}
                className={`fixed inset-0 z-[45] bg-black/40 transition-all duration-300 ${menuOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
            />

            {/* Slide Menu */}
            <div
                className={`fixed right-0 top-0 z-[50] h-screen w-[280px] max-w-[85%] bg-white p-6 shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="mb-10 flex items-center justify-between">
                    <h2 className="text-xl font-bold">
                        Guzal <span className="text-[#FF4B5F]">Kids</span>
                    </h2>

                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close menu"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-black transition hover:bg-[#FF4B5F] hover:text-white"
                    >
                        <FaTimes />
                    </button>
                </div>

                <nav>
                    <ul className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    aria-current={
                                        isActiveLink(link.href)
                                            ? "page"
                                            : undefined
                                    }
                                    className={`block rounded-lg px-4 py-3 font-medium transition-all duration-300 ${isActiveLink(link.href)
                                            ? "bg-[#FF4B5F] text-white"
                                            : "hover:bg-[#FF4B5F] hover:text-white"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* ================= CART DRAWER ================= */}

            {/* Cart Overlay */}
            <div
                onClick={closeCart}
                className={`fixed inset-0 z-[60] bg-black/50 transition-all duration-300 ${cartOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
            />

            {/* Cart Sidebar */}
            <div
                className={`fixed right-0 top-0 z-[70] flex h-screen w-[400px] max-w-[90%] flex-col bg-white shadow-2xl transition-transform duration-500 ease-in-out ${cartOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Cart Header */}
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                    <h2 className="text-xl font-bold">
                        Shopping Cart

                        <span className="ml-2 text-sm font-medium text-gray-400">
                            ({totalQuantity})
                        </span>
                    </h2>

                    <button
                        type="button"
                        onClick={closeCart}
                        aria-label="Close cart"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-[#FF4B5F] hover:text-white"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Cart Body */}
                {cartItems.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0F1] text-3xl text-[#FF4B5F]">
                            <FaShoppingCart />
                        </div>

                        <h3 className="text-lg font-bold text-gray-800">
                            Your cart is empty!
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Looks like you haven't added anything to your cart yet.
                        </p>

                        <Link
                            href="/shop"
                            onClick={closeCart}
                            className="mt-6 rounded-full bg-[#FF4B5F] px-7 py-3 text-sm font-semibold text-white transition hover:bg-black"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                        {cartItems.map((item) => {
                            const product = item.product;

                            return (
                                <div
                                    key={product.id}
                                    className="group flex gap-4 rounded-xl border border-[#FFE0E2] bg-[#FFFAFA] p-3 shadow-[0_2px_10px_rgba(255,75,95,0.06)] transition-all duration-300 hover:border-[#FF4B5F]/40 hover:bg-white hover:shadow-[0_5px_18px_rgba(255,75,95,0.12)]"
                                >
                                    {/* Product Image */}
                                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                        <Image
                                            src={product.main_image}
                                            alt={product.title}
                                            fill
                                            sizes="96px"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Product Info */}
                                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                                        <div>
                                            <h3 className="line-clamp-1 font-semibold text-gray-800 transition-colors duration-300 group-hover:text-[#FF4B5F]">
                                                {product.title}
                                            </h3>

                                            <p className="mt-1 text-sm font-bold text-[#FF4B5F]">
                                                ${product.discount_price || product.price}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between gap-2">
                                            {/* Quantity */}
                                            <div className="flex items-center gap-3 rounded-full border border-[#FFE0E2] bg-white px-3 py-1">
                                                <button
                                                    type="button"
                                                    disabled={item.quantity <= 1}
                                                    onClick={() =>
                                                        updateQuantity(
                                                            product.id,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="text-gray-500 transition hover:text-[#FF4B5F] disabled:cursor-not-allowed disabled:opacity-30"
                                                >
                                                    <FaMinus size={10} />
                                                </button>

                                                <span className="text-sm font-semibold">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            product.id,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="text-gray-500 transition hover:text-[#FF4B5F]"
                                                >
                                                    <FaPlus size={10} />
                                                </button>
                                            </div>

                                            {/* Remove */}
                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(product.id)}
                                                aria-label="Remove product"
                                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-400 transition-all duration-300 hover:bg-[#FFF0F1] hover:text-[#FF4B5F]"
                                            >
                                                <FaTrash size={13} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Cart Footer */}
                <div className="border-t border-gray-100 p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <span className="font-semibold text-gray-700">
                            Subtotal
                        </span>

                        <span className="text-lg font-bold">
                            ৳{totalPrice.toFixed(2)}
                        </span>
                    </div>

                    <Link
                        href="/check-out"
                        onClick={closeCart}
                        aria-disabled={cartItems.length === 0}
                        className={`block w-full rounded-full py-3 text-center font-semibold text-white transition ${cartItems.length > 0
                                ? "bg-[#FF4B5F] hover:bg-black"
                                : "pointer-events-none cursor-not-allowed bg-gray-300"
                            }`}
                    >
                        Checkout
                    </Link>
                </div>
            </div>
        </>
    );
}
