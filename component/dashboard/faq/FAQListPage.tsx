
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import {
    FaPlus,
    FaPenToSquare,
    FaTrash,

} from "react-icons/fa6";
import { FaQuestionCircle, FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

type IFAQ = {
    id: number;
    question: string;
    answer: string;
    created_at: string;
};

const ITEMS_PER_PAGE = 5;

export default function FAQListPage() {
    const [faqs, setFaqs] = useState<IFAQ[]>([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    // Fetch FAQs
    useEffect(() => {
        let ignore = false;

        const fetchFAQs = async () => {
            try {
                const response = await axios.get("/api/faq");

                if (!ignore && response.data.success) {
                    setFaqs(response.data.data || []);
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Fetch FAQ Error:", error);
                    toast.error("Failed to load FAQs");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchFAQs();

        return () => {
            ignore = true;
        };
    }, []);

    // Search FAQ
    const filteredFaqs = faqs.filter((faq) => {
        const searchText = search.toLowerCase();

        return (
            faq.question.toLowerCase().includes(searchText) ||
            faq.answer.toLowerCase().includes(searchText)
        );
    });

    // Pagination
    const totalPages = Math.ceil(filteredFaqs.length / ITEMS_PER_PAGE);

    const paginatedFaqs = filteredFaqs.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    // Delete FAQ
    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this FAQ?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            const response = await axios.delete(`/api/faq?id=${id}`);

            if (response.data.success) {
                setFaqs((prev) => prev.filter((faq) => faq.id !== id));

                toast.success("FAQ deleted successfully!");

                const remainingFaqs = filteredFaqs.length - 1;

                const updatedTotalPages = Math.ceil(
                    remainingFaqs / ITEMS_PER_PAGE
                );

                if (currentPage > updatedTotalPages && currentPage > 1) {
                    setCurrentPage((prev) => prev - 1);
                }
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message || "Failed to delete FAQ"
                );
            } else {
                toast.error("Something went wrong!");
            }
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className="min-h-screen bg-[#FFF9F7] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        FAQ Management
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage frequently asked questions for your store.
                    </p>
                </div>

                <Link
                    href="/admin/faq/add"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF4B5F] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#e83c50]"
                >
                    <FaPlus />
                    Add FAQ
                </Link>

            </div>

            {/* Summary Card */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm text-gray-500">
                                Total FAQs
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-gray-800">
                                {loading ? "..." : faqs.length}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0ED] text-xl text-[#FF4B5F]">
                            <FaQuestionCircle />
                        </div>

                    </div>
                </div>

            </div>

            {/* Search */}
            <div className="mb-6 rounded-2xl border border-[#FFE6E2] bg-white p-4">

                <div className="relative">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        placeholder="Search FAQ question or answer..."
                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#FF4B5F]"
                    />
                </div>

            </div>

            {/* FAQ Table */}
            <div className="overflow-hidden rounded-2xl border border-[#FFE6E2] bg-white">

                <div className="border-b border-gray-100 px-5 py-4">

                    <h2 className="font-bold text-gray-800">
                        All Frequently Asked Questions
                    </h2>

                    <p className="mt-1 text-xs text-gray-400">
                        Showing {filteredFaqs.length} FAQ(s)
                    </p>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[700px] text-left">

                        <thead className="bg-[#FFF9F7]">
                            <tr className="text-xs font-bold uppercase tracking-wide text-gray-500">
                                <th className="px-5 py-4">Question</th>
                                <th className="px-5 py-4">Answer</th>
                                <th className="px-5 py-4">Created At</th>
                                <th className="px-5 py-4 text-center">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {/* Loading */}
                            {loading && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-5 py-16 text-center text-sm text-gray-500"
                                    >
                                        Loading FAQs...
                                    </td>
                                </tr>
                            )}

                            {/* FAQ Data */}
                            {!loading &&
                                paginatedFaqs.map((faq) => (
                                    <tr
                                        key={faq.id}
                                        className="transition hover:bg-[#FFFCFB]"
                                    >

                                        <td className="max-w-[250px] px-5 py-4">
                                            <p className="font-semibold text-gray-800">
                                                {faq.question}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                ID: #{faq.id}
                                            </p>
                                        </td>

                                        <td className="max-w-[300px] px-5 py-4">
                                            <p className="line-clamp-2 text-sm leading-6 text-gray-500">
                                                {faq.answer}
                                            </p>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500">
                                            {new Date(
                                                faq.created_at
                                            ).toLocaleDateString("en-GB")}
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <Link
                                                    href={`/admin/faq/edit/${faq.id}`}
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                                    title="Edit FAQ"
                                                >
                                                    <FaPenToSquare />
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(faq.id)
                                                    }
                                                    disabled={deletingId === faq.id}
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                                                    title="Delete FAQ"
                                                >
                                                    {deletingId === faq.id ? (
                                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-400 border-t-transparent" />
                                                    ) : (
                                                        <FaTrash />
                                                    )}
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                            {/* Empty State */}
                            {!loading && paginatedFaqs.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="px-5 py-16 text-center"
                                    >
                                        <FaQuestionCircle className="mx-auto mb-3 text-4xl text-gray-200" />

                                        <p className="font-semibold text-gray-500">
                                            No FAQ found
                                        </p>

                                        <p className="mt-1 text-sm text-gray-400">
                                            Try another search or add a new FAQ.
                                        </p>
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                {/* Pagination */}
                {!loading && totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">

                        <p className="text-sm text-gray-500">
                            Page {currentPage} of {totalPages}
                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                onClick={() =>
                                    setCurrentPage((prev) => prev - 1)
                                }
                                disabled={currentPage === 1}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:border-[#FF4B5F] hover:text-[#FF4B5F] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <button
                                onClick={() =>
                                    setCurrentPage((prev) => prev + 1)
                                }
                                disabled={currentPage === totalPages}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:border-[#FF4B5F] hover:text-[#FF4B5F] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>

                    </div>
                )}

            </div>

        </section>
    );
}
