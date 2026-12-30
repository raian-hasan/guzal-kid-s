"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    FaPlus,
    FaSearch,
    FaRegEdit,
    FaRegTrashAlt,
} from "react-icons/fa";
import axios from "axios";
import { useRouter } from "next/navigation";

interface IGiftCard {
    id: number;
    title: string;
    image: string;
}

export default function GiftCardList() {
    const [giftCard, setGiftCard] = useState<IGiftCard[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter()



    const deleteGiftCard = async (id: number) => {
        try {
            const { data } = await axios.delete(`/api/gift-card?id=${id}`);

            if (data.success) {
                setGiftCard((prev) => prev.filter((card) => card.id !== id));
            }
        } catch (error) {
            console.error("Failed to delete gift card:", error);
        }
    };


    // Get Gift Cards
    useEffect(() => {
        const getGiftCards = async () => {
            try {
                const { data } = await axios.get("/api/gift-card");

                if (data.success) {
                    setGiftCard(data.data || []);
                }
            } catch (error) {
                console.error("Failed to fetch gift cards:", error);
            } finally {
                setLoading(false);
            }
        };

        getGiftCards();
    }, []);

    return (
        <section className="w-full">

            {/* Page Header */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        Gift Cards
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage all your gift cards from here.
                    </p>
                </div>

                <Link
                    href="/admin/gift-card/add"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF4B5F] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-black"
                >
                    <FaPlus className="text-xs" />
                    Add Gift Card
                </Link>
            </div>

            {/* Gift Card Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

                {/* Table Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">
                    <div>
                        <h2 className="text-lg font-bold text-gray-800">
                            All Gift Cards
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Total {giftCard.length} gift cards
                        </p>
                    </div>

                    {/* Search */}
                    <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-gray-200 px-3 sm:w-[260px]">
                        <FaSearch className="text-sm text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search gift cards..."
                            className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                        />
                    </div>
                </div>

                {/* Responsive Table */}
                <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">

                        <thead>
                            <tr className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                                <th className="px-6 py-4">#</th>
                                <th className="px-6 py-4">Image</th>
                                <th className="px-6 py-4">Gift Card Title</th>
                                <th className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="py-10 text-center text-sm text-gray-500">
                                        Loading gift cards...
                                    </td>
                                </tr>
                            ) : giftCard.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="py-10 text-center text-sm text-gray-500">
                                        No gift cards found.
                                    </td>
                                </tr>
                            ) : (
                                giftCard.map((card, index) => (
                                    <tr
                                        key={card.id}
                                        className="transition-colors hover:bg-[#FFFBF6]"
                                    >
                                        {/* Serial */}
                                        <td className="px-6 py-4 text-sm font-medium text-gray-500">
                                            {String(index + 1).padStart(2, "0")}
                                        </td>

                                        {/* Image */}
                                        <td className="px-6 py-4">
                                            <div className="relative h-[55px] w-[55px] overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
                                                <Image
                                                    src={card.image}
                                                    alt={card.title}
                                                    fill
                                                    sizes="55px"
                                                    className="object-cover"
                                                />
                                            </div>
                                        </td>

                                        {/* Title */}
                                        <td className="px-6 py-4">
                                            <h3 className="text-sm font-semibold text-gray-800">
                                                {card.title}
                                            </h3>
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                {/* Edit Button */}
                                                <button
                                                    type="button"
                                                    title="Edit Gift Card"
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-500 transition-all hover:bg-blue-500 hover:text-white"
                                                >
                                                    <Link href={`/admin/gift-card/edit/${card.id}`}>
                                                        <FaRegEdit className="text-sm" />
                                                    </Link>

                                                </button>

                                                {/* Delete Button */}
                                                <button
                                                    onClick={() => deleteGiftCard(card.id)}
                                                    type="button"
                                                    title="Delete Gift Card"
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-all hover:bg-red-500 hover:text-white"
                                                >
                                                    <FaRegTrashAlt className="text-sm" />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
                    <p className="text-xs text-gray-500">
                        Showing {giftCard.length} gift cards
                    </p>
                </div>

            </div>
        </section>
    );
}