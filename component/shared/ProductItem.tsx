
"use client";

import { useCartStore } from "@/store/cartStore";
import { IProduct } from "@/types/product_type";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    FaCartPlus,
    FaShoppingCart,
    FaHeart,
    FaRegHeart,
} from "react-icons/fa";
import { toast } from "react-toastify";

export default function ProductItem({ product }: { product: IProduct }) {
    const {
        addToCart,
        removeFromCart,
        items,
        favorites,
        toggleFavorite,
    } = useCartStore((state) => state);

    const router = useRouter();

    const isAddedToCart = items.some(
        (item) => item.product.id === product.id
    );

    const isFavorite = favorites.some(
        (item) => item.id === product.id
    );

    // Add / Remove Cart
    const handleAddToCart = () => {
        if (isAddedToCart) {
            removeFromCart(product.id);
            toast.error("Product removed from cart!");
        } else {
            addToCart(product);
            toast.success("Product added to cart!");
        }
    };

    // Add / Remove Favorite
    const handleFavorite = () => {
        toggleFavorite(product);

        if (isFavorite) {
            toast.info("Product removed from favorites!");
        } else {
            toast.success("Product added to favorites!");
        }
    };

    return (
        <div
            onClick={() =>
                router.push(`/product-details/${product.slug}`)
            }
            className="product mb-[15px] cursor-pointer overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea8685] transition-transform duration-300 hover:-translate-y-[5px] sm:mb-[25px] sm:rounded-[15px]"
        >
            {/* Product Image */}
            <div className="relative block overflow-hidden">
                <Link href={`/product-details/${product.slug}`}>
                    <Image
                        src={product.main_image}
                        alt={product.title}
                        width={400}
                        height={400}
                        className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                </Link>

                {/* Add To Favorite Button */}
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleFavorite();
                    }}
                    aria-label={
                        isFavorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                    }
                    className={`absolute right-2 top-2 z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 hover:scale-110 sm:right-3 sm:top-3 sm:h-[38px] sm:w-[38px] ${isFavorite
                            ? "text-[#FF4B5F]"
                            : "text-gray-500 hover:text-[#FF4B5F]"
                        }`}
                >
                    {isFavorite ? (
                        <FaHeart className="text-[15px] sm:text-[17px]" />
                    ) : (
                        <FaRegHeart className="text-[15px] sm:text-[17px]" />
                    )}
                </button>
            </div>

            {/* Product Information */}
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
                    {/* Product Price */}
                    <div className="flex min-w-0 flex-wrap items-center gap-[4px] sm:gap-[8px]">
                        <span className="text-[15px] font-semibold text-[#FF4B5F] sm:text-[24px]">
                            ${product.discount_price}
                        </span>

                        <span className="text-[10px] font-medium text-gray-400 line-through sm:text-[15px]">
                            ${product.price}
                        </span>
                    </div>

                    {/* Add / Remove Cart Button */}
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart();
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
}
