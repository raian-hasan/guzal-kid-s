/* eslint-disable react/no-unescaped-entities */

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaPlus,
    FaBlog,
    FaSpinner,
    FaEdit,
    FaTrash,
} from "react-icons/fa";
import { toast } from "react-toastify";

interface IBlog {
    id: number;
    title: string;
    description: string;
    image: string;
}

export default function BlogList() {
    const [blogs, setBlogs] = useState<IBlog[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    useEffect(() => {
        let isCancelled = false;

        const fetchBlogs = async () => {
            try {
                const response = await fetch("/api/blogs");
                const result = await response.json();

                if (isCancelled) return;

                if (result.status) {
                    setBlogs(result.data || []);
                } else {
                    toast.error(result.message || "Failed to load blogs.");
                }
            } catch (error) {
                if (isCancelled) return;

                console.error("Fetch Blogs Error:", error);
                toast.error("Something went wrong!");
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        };

        void fetchBlogs();

        return () => {
            isCancelled = true;
        };
    }, []);

    // Delete Blog
    const handleDelete = async (id: number) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            const response = await fetch(`/api/blogs?id=${id}`, {
                method: "DELETE",
            });

            const result = await response.json();

            if (result.status) {
                setBlogs((prev) => prev.filter((blog) => blog.id !== id));
                toast.success(result.message || "Blog deleted successfully!");
            } else {
                toast.error(result.message || "Failed to delete blog.");
            }
        } catch (error) {
            console.error("Delete Blog Error:", error);
            toast.error("Something went wrong!");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className="min-h-screen bg-[#FFF9F8] p-[15px] sm:p-[25px]">

            {/* Page Header */}
            <div className="mb-[25px] flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="font-exo text-[25px] font-bold text-gray-800 sm:text-[32px]">
                        Blog List
                    </h1>

                    <p className="mt-1 text-[13px] text-gray-500 sm:text-[14px]">
                        Manage all your blogs from here.
                    </p>
                </div>

                {/* Add Blog Button */}
                <Link
                    href="/admin/blog/index/add"
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#FF4B5F] px-[15px] py-[11px] text-[13px] font-semibold text-white transition-all duration-300 hover:bg-black sm:px-[20px] sm:py-[12px] sm:text-[14px]"
                >
                    <FaPlus />
                    Add Blog
                </Link>

            </div>

            {/* Blog Count */}
            <div className="mb-[20px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                <div className="flex items-center gap-4 rounded-[12px] border border-[#F0D8D5] bg-white p-[18px] shadow-sm">

                    <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[10px] bg-[#FFDBD7] text-[20px] text-[#FF4B5F]">
                        <FaBlog />
                    </div>

                    <div>
                        <p className="text-[13px] text-gray-500">
                            Total Blogs
                        </p>

                        <h3 className="mt-1 text-[23px] font-bold text-gray-800">
                            {loading ? "..." : blogs.length}
                        </h3>
                    </div>

                </div>

            </div>

            {/* Blog Table */}
            <div className="overflow-hidden rounded-[12px] border border-[#F0D8D5] bg-white shadow-sm">

                {/* Table Header */}
                <div className="border-b border-[#F0D8D5] px-[18px] py-[16px] sm:px-[22px]">

                    <h2 className="font-exo text-[18px] font-bold text-gray-800">
                        All Blogs
                    </h2>

                    <p className="mt-1 text-[12px] text-gray-500">
                        View and manage your blog posts.
                    </p>

                </div>

                {/* Loading */}
                {loading ? (

                    <div className="flex min-h-[250px] items-center justify-center gap-3 text-[#FF4B5F]">
                        <FaSpinner className="animate-spin text-[22px]" />

                        <span className="text-[14px] font-medium">
                            Loading blogs...
                        </span>
                    </div>

                ) : blogs.length > 0 ? (

                    <>
                        {/* Desktop Table */}
                        <div className="hidden overflow-x-auto md:block">

                            <table className="w-full border-collapse text-left">

                                <thead>
                                    <tr className="bg-[#FFF9F8] text-[13px] text-gray-600">

                                        <th className="w-[80px] px-5 py-4 font-semibold">
                                            #
                                        </th>

                                        <th className="w-[180px] px-5 py-4 font-semibold">
                                            Blog Image
                                        </th>

                                        <th className="px-5 py-4 font-semibold">
                                            Blog Title
                                        </th>

                                        <th className="w-[180px] px-5 py-4 text-center font-semibold">
                                            Actions
                                        </th>

                                    </tr>
                                </thead>

                                <tbody>
                                    {blogs.map((blog, index) => (
                                        <tr
                                            key={blog.id}
                                            className="border-t border-[#F0D8D5] transition-colors hover:bg-[#FFF9F8]"
                                        >

                                            <td className="px-5 py-4 text-[13px] font-semibold text-[#FF4B5F]">
                                                {String(index + 1).padStart(2, "0")}
                                            </td>

                                            {/* Blog Image */}
                                            <td className="px-5 py-4">

                                                <div className="relative h-[75px] w-[110px] overflow-hidden rounded-[8px] border border-gray-100 bg-[#FFF9F8]">

                                                    {blog.image ? (
                                                        <Image
                                                            src={blog.image}
                                                            alt={blog.title}
                                                            fill
                                                            sizes="110px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-[22px] text-[#FF4B5F]">
                                                            <FaBlog />
                                                        </div>
                                                    )}

                                                </div>

                                            </td>

                                            {/* Blog Title */}
                                            <td className="px-5 py-4">

                                                <h3 className="max-w-[450px] text-[14px] font-semibold text-gray-800">
                                                    {blog.title}
                                                </h3>

                                            </td>

                                            {/* Action Buttons */}
                                            <td className="px-5 py-4">

                                                <div className="flex items-center justify-center gap-2">

                                                    <Link
                                                        href={`/admin/blog/index/edit/${blog.id}`}
                                                        title="Edit Blog"
                                                        className="flex h-[36px] w-[36px] items-center justify-center rounded-[7px] bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                                    >
                                                        <FaEdit />
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(blog.id)}
                                                        disabled={deletingId === blog.id}
                                                        title="Delete Blog"
                                                        className="flex h-[36px] w-[36px] items-center justify-center rounded-[7px] bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        {deletingId === blog.id ? (
                                                            <FaSpinner className="animate-spin" />
                                                        ) : (
                                                            <FaTrash />
                                                        )}
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>

                        {/* Mobile Blog Cards */}
                        <div className="space-y-3 p-3 md:hidden">

                            {blogs.map((blog, index) => (
                                <div
                                    key={blog.id}
                                    className="rounded-[10px] border border-[#F0D8D5] bg-[#FFF9F8] p-[12px]"
                                >

                                    <div className="flex items-center gap-3">

                                        {/* Blog Image */}
                                        <div className="relative h-[75px] w-[90px] shrink-0 overflow-hidden rounded-[8px] border border-gray-100 bg-white">

                                            {blog.image ? (
                                                <Image
                                                    src={blog.image}
                                                    alt={blog.title}
                                                    fill
                                                    sizes="90px"
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-[22px] text-[#FF4B5F]">
                                                    <FaBlog />
                                                </div>
                                            )}

                                        </div>

                                        {/* Blog Info */}
                                        <div className="min-w-0 flex-1">

                                            <span className="mb-1 block text-[11px] font-bold text-[#FF4B5F]">
                                                Blog #{String(index + 1).padStart(2, "0")}
                                            </span>

                                            <h3 className="line-clamp-2 text-[13px] font-bold leading-5 text-gray-800">
                                                {blog.title}
                                            </h3>

                                        </div>

                                    </div>

                                    {/* Mobile Action Buttons */}
                                    <div className="mt-3 flex items-center justify-end gap-2 border-t border-[#F0D8D5] pt-3">

                                        <Link
                                            href={`/admin/blog/index/edit/${blog.id}`}
                                            className="inline-flex items-center gap-2 rounded-[7px] bg-blue-50 px-3 py-2 text-[12px] font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                        >
                                            <FaEdit />
                                            Edit
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(blog.id)}
                                            disabled={deletingId === blog.id}
                                            className="inline-flex items-center gap-2 rounded-[7px] bg-red-50 px-3 py-2 text-[12px] font-semibold text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                                        >
                                            {deletingId === blog.id ? (
                                                <FaSpinner className="animate-spin" />
                                            ) : (
                                                <FaTrash />
                                            )}
                                            Delete
                                        </button>

                                    </div>

                                </div>
                            ))}

                        </div>
                    </>

                ) : (

                    /* Empty State */
                    <div className="flex min-h-[280px] flex-col items-center justify-center px-5 text-center">

                        <div className="mb-4 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#FFDBD7] text-[25px] text-[#FF4B5F]">
                            <FaBlog />
                        </div>

                        <h3 className="font-exo text-[19px] font-bold text-gray-800">
                            No Blogs Found
                        </h3>

                        <p className="mt-2 text-[13px] text-gray-500">
                            You haven't added any blogs yet.
                        </p>

                        <Link
                            href="/admin/blog/index/add"
                            className="mt-5 inline-flex items-center gap-2 rounded-[8px] bg-[#FF4B5F] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-black"
                        >
                            <FaPlus />
                            Add Your First Blog
                        </Link>

                    </div>

                )}

            </div>

        </section>
    );
}
