"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
    FaStar,
    FaBoxOpen,
    FaPenToSquare,
} from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { IProduct } from "@/types/product_type";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const ProductsPage = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);

    const router = useRouter();

    const productsPerPage = 5;

    const totalPages = Math.ceil(products.length / productsPerPage);

    const startIndex = (currentPage - 1) * productsPerPage;

    const currentProducts = products.slice(
        startIndex,
        startIndex + productsPerPage
    );

    const handleDel = async (id: number) => {
        try {
            const { data } = await axios.delete(`/api/products?id=${id}`);

            if (data.status) {
                const updatedProducts = products.filter(
                    (product) => product.id !== id
                );

                setProducts(updatedProducts);

                const updatedTotalPages = Math.ceil(
                    updatedProducts.length / productsPerPage
                );

                if (currentPage > updatedTotalPages) {
                    setCurrentPage(updatedTotalPages || 1);
                }

                toast.success("Product deleted successfully");
            }
        } catch (error) {
            console.log(error);
            toast.error("Failed to delete product");
        }
    };

    useEffect(() => {
        const getProducts = async () => {
            try {
                const { data } = await axios.get("/api/products");

                if (data.status) {
                    setProducts(data.data);
                }
            } catch (error) {
                console.log("Products Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        getProducts();
    }, []);

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-exo text-2xl font-bold text-[#222222] sm:text-3xl">
                        Products
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage all your store products here.
                    </p>
                </div>
            </div>

            {/* Products Count */}
            <div className="rounded-xl border border-[#F0D8D5] bg-white p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1EF] text-xl text-[#FF4B5F]">
                        <FaBoxOpen />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Products
                        </p>

                        <h2 className="text-2xl font-bold text-[#222222]">
                            {loading ? "..." : products.length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Products Table */}
            <div className="overflow-hidden rounded-xl border border-[#F0D8D5] bg-white shadow-sm">

                <div className="border-b border-[#F0D8D5] px-5 py-4">
                    <h2 className="font-exo text-lg font-bold text-[#222222]">
                        All Products
                    </h2>
                </div>

                {loading ? (

                    /* Loading Skeleton */
                    <div className="space-y-4 p-5">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex animate-pulse items-center gap-4"
                            >
                                <div className="h-14 w-14 shrink-0 rounded-lg bg-[#FFE9E6]" />

                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-1/3 rounded bg-[#FFE9E6]" />
                                    <div className="h-3 w-1/2 rounded bg-[#FFF1EF]" />
                                </div>

                                <div className="hidden h-4 w-16 rounded bg-[#FFE9E6] sm:block" />
                                <div className="hidden h-4 w-16 rounded bg-[#FFE9E6] sm:block" />
                            </div>
                        ))}
                    </div>

                ) : products.length === 0 ? (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <FaBoxOpen className="mb-4 text-5xl text-[#FFB8B2]" />

                        <h3 className="text-lg font-semibold text-[#222222]">
                            No Products Found
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Start adding products to your store.
                        </p>
                    </div>

                ) : (

                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full text-left">

                                <thead className="bg-[#FFF9F8]">
                                    <tr className="text-sm text-gray-600">
                                        <th className="px-5 py-4 font-semibold">
                                            #
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Product
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Product Type
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Rating
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Price
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Discount Price
                                        </th>

                                        <th className="px-5 py-4 text-center font-semibold">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#F5E5E3]">

                                    {currentProducts.map((product, index) => (
                                        <tr
                                            key={product.id}
                                            className="transition-colors hover:bg-[#FFFAF9]"
                                        >

                                            {/* Serial */}
                                            <td className="px-5 py-4 text-sm font-medium text-gray-500">
                                                {String(startIndex + index + 1).padStart(2, "0")}
                                            </td>

                                            {/* Product */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#FFF1EF]">
                                                        <Image
                                                            src={product.main_image}
                                                            alt={product.title}
                                                            fill
                                                            sizes="56px"
                                                            className="object-cover"
                                                        />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <h3 className="max-w-[220px] truncate text-sm font-semibold text-[#222222]">
                                                            {product.title}
                                                        </h3>

                                                        <p className="mt-1 line-clamp-1 max-w-[220px] text-xs text-gray-500">
                                                            {product.short_description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Product Type */}
                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${product.product_type === "trendy_kids"
                                                            ? "bg-[#FFF1EF] text-[#FF4B5F]"
                                                            : "bg-green-50 text-green-600"
                                                        }`}
                                                >
                                                    {product.product_type === "trendy_kids"
                                                        ? "Trendy Kids"
                                                        : "Regular"}
                                                </span>
                                            </td>

                                            {/* Rating */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-1 text-sm font-medium text-[#222222]">
                                                    <FaStar className="text-[#FFB800]" />
                                                    {product.ratting}
                                                </div>
                                            </td>

                                            {/* Regular Price */}
                                            <td className="px-5 py-4 text-sm font-medium text-gray-500">
                                                ${product.price}
                                            </td>

                                            {/* Discount Price */}
                                            <td className="px-5 py-4">
                                                <span className="text-sm font-bold text-[#FF4B5F]">
                                                    ${product.discount_price}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-center gap-2">

                                                    <button
                                                        onClick={() =>
                                                            router.push(`/admin/products/edit/${product.id}`)
                                                        }
                                                        aria-label="Edit product"
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF1EF] text-[#FF4B5F] transition-colors hover:bg-[#FF4B5F] hover:text-white"
                                                    >
                                                        <FaPenToSquare />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDel(product.id)}
                                                        type="button"
                                                        aria-label="Delete product"
                                                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                                                    >
                                                        <FaTrash />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    ))}

                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Product Cards */}
                        <div className="grid grid-cols-1 gap-3 p-4 md:hidden">

                            {currentProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex gap-3 rounded-xl border border-[#F0D8D5] bg-[#FFFAF9] p-3"
                                >

                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#FFF1EF]">
                                        <Image
                                            src={product.main_image}
                                            alt={product.title}
                                            fill
                                            sizes="80px"
                                            className="object-cover"
                                        />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <h3 className="truncate text-sm font-semibold text-[#222222]">
                                            {product.title}
                                        </h3>

                                        <p className="mt-1 line-clamp-1 text-xs text-gray-500">
                                            {product.short_description}
                                        </p>

                                        <div className="mt-2 flex items-center justify-between gap-2">

                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="text-sm font-bold text-[#FF4B5F]">
                                                    ৳{product.discount_price}
                                                </span>

                                                <span className="text-xs text-gray-400 line-through">
                                                    ৳{product.price}
                                                </span>
                                            </div>

                                            <div className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#222222]">
                                                <FaStar className="text-[#FFB800]" />
                                                {product.ratting}
                                            </div>

                                        </div>

                                        {/* Mobile Actions */}
                                        <div className="mt-2 flex items-center gap-2">

                                            <button
                                                onClick={() =>
                                                    router.push(`/admin/products/edit/${product.id}`)
                                                }
                                                aria-label="Edit product"
                                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF1EF] text-[#FF4B5F] transition-colors hover:bg-[#FF4B5F] hover:text-white"
                                            >
                                                <FaPenToSquare />
                                            </button>

                                            <button
                                                onClick={() => handleDel(product.id)}
                                                type="button"
                                                aria-label="Delete product"
                                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>

                                    </div>

                                </div>
                            ))}

                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F0D8D5] px-5 py-4 sm:flex-row">

                                <p className="text-sm text-gray-500">
                                    Showing{" "}
                                    <span className="font-semibold text-[#222222]">
                                        {startIndex + 1}
                                    </span>
                                    {" - "}
                                    <span className="font-semibold text-[#222222]">
                                        {Math.min(startIndex + productsPerPage, products.length)}
                                    </span>
                                    {" of "}
                                    <span className="font-semibold text-[#222222]">
                                        {products.length}
                                    </span>
                                    {" products"}
                                </p>

                                <div className="flex items-center gap-2">

                                    {/* Previous */}
                                    <button
                                        type="button"
                                        disabled={currentPage === 1}
                                        onClick={() =>
                                            setCurrentPage((prev) => prev - 1)
                                        }
                                        className="rounded-lg border border-[#F0D8D5] px-3 py-2 text-sm font-medium text-[#FF4B5F] transition-colors hover:bg-[#FFF1EF] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Previous
                                    </button>

                                    {/* Page Numbers */}
                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map((page) => (
                                        <button
                                            key={page}
                                            type="button"
                                            onClick={() => setCurrentPage(page)}
                                            className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${currentPage === page
                                                ? "bg-[#FF4B5F] text-white"
                                                : "border border-[#F0D8D5] text-gray-600 hover:bg-[#FFF1EF]"
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    ))}

                                    {/* Next */}
                                    <button
                                        type="button"
                                        disabled={currentPage === totalPages}
                                        onClick={() =>
                                            setCurrentPage((prev) => prev + 1)
                                        }
                                        className="rounded-lg border border-[#F0D8D5] px-3 py-2 text-sm font-medium text-[#FF4B5F] transition-colors hover:bg-[#FFF1EF] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Next
                                    </button>

                                </div>
                            </div>
                        )}

                    </>
                )}

            </div>
        </div>
    );
};

export default ProductsPage;