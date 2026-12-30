
"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    FaEnvelope,
    FaEye,
    FaSpinner,
    FaArrowLeft,
    FaRotate,
    FaPaperPlane,
    FaUser,
    FaCalendar,
    FaArrowsRotate,
} from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";

interface IContact {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: "new" | "read" | "replied" | "closed";
    created_at: string;
}

export default function ContactMessagesPage() {
    const [messages, setMessages] = useState<IContact[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedMessage, setSelectedMessage] = useState<IContact | null>(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    // Fetch Contact Messages
    const fetchMessages = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/contact");

            if (data.success) {
                setMessages(data.data || []);
            }
        } catch (error) {
            console.error("Contact Messages Error:", error);
            toast.error("Failed to load contact messages.");
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial Fetch
    useEffect(() => {
        let ignore = false;

        const loadMessages = async () => {
            try {
                const { data } = await axios.get("/api/contact");

                if (!ignore && data.success) {
                    setMessages(data.data || []);
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Contact Messages Error:", error);
                    toast.error("Failed to load contact messages.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadMessages();

        return () => {
            ignore = true;
        };
    }, []);

    // Refresh Messages
    const handleRefresh = () => {
        setLoading(true);
        fetchMessages();
    };

    // Update Message Status
    const handleStatusChange = async (
        id: number,
        status: IContact["status"]
    ) => {
        if (updatingStatus) return;

        try {
            setUpdatingStatus(true);

            const { data } = await axios.patch(`/api/contact/${id}`, {
                status,
            });

            if (!data.success) {
                toast.error(data.message || "Status update failed.");
                return;
            }

            // Update Messages List
            setMessages((prev) =>
                prev.map((item) =>
                    item.id === id
                        ? { ...item, status }
                        : item
                )
            );

            // Update Selected Message
            setSelectedMessage((prev) =>
                prev?.id === id
                    ? { ...prev, status }
                    : prev
            );

            toast.success("Message status updated successfully!");

        } catch (error) {
            console.error("Status Update Error:", error);

            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to update message status."
                );
            } else {
                toast.error("Something went wrong.");
            }
        } finally {
            setUpdatingStatus(false);
        }
    };

    // Search Messages
    const filteredMessages = messages.filter((item) =>
        `${item.name} ${item.email} ${item.subject}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Status Style
    const getStatusStyle = (status: string) => {
        switch (status) {
            case "new":
                return "bg-blue-100 text-blue-600";

            case "read":
                return "bg-yellow-100 text-yellow-700";

            case "replied":
                return "bg-green-100 text-green-700";

            case "closed":
                return "bg-gray-100 text-gray-600";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    // Date Format
    const formatDate = (date: string) => {
        return new Date(date).toLocaleString("en-BD", {
            dateStyle: "medium",
            timeStyle: "short",
        });
    };

    return (
        <section className="min-h-screen bg-[#FFF9F7] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="mb-2 text-sm font-semibold text-[#FF4B5F]">
                        CUSTOMER SUPPORT
                    </p>

                    <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        Contact Messages
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage messages received from your customers.
                    </p>
                </div>

                <button
                    onClick={handleRefresh}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e83d50] disabled:opacity-60"
                >
                    <FaRotate className={loading ? "animate-spin" : ""} />
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">

                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <FaEnvelope className="mb-3 text-xl text-[#FF4B5F]" />
                    <p className="text-2xl font-bold text-gray-800">
                        {messages.length}
                    </p>
                    <p className="text-sm text-gray-500">Total Messages</p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <FaEnvelope className="mb-3 text-xl text-blue-500" />
                    <p className="text-2xl font-bold text-gray-800">
                        {messages.filter((item) => item.status === "new").length}
                    </p>
                    <p className="text-sm text-gray-500">New Messages</p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <FaEye className="mb-3 text-xl text-yellow-500" />
                    <p className="text-2xl font-bold text-gray-800">
                        {messages.filter((item) => item.status === "read").length}
                    </p>
                    <p className="text-sm text-gray-500">Read Messages</p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <FaPaperPlane className="mb-3 text-xl text-green-500" />
                    <p className="text-2xl font-bold text-gray-800">
                        {messages.filter((item) => item.status === "replied").length}
                    </p>
                    <p className="text-sm text-gray-500">Replied</p>
                </div>

            </div>

            {/* Message Details */}
            {selectedMessage ? (
                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

                    {/* Back Button */}
                    <button
                        onClick={() => setSelectedMessage(null)}
                        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#FF4B5F] hover:underline"
                    >
                        <FaArrowLeft />
                        Back to Messages
                    </button>

                    {/* Subject & Status */}
                    <div className="mb-6 flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                {selectedMessage.subject}
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Message ID: #{selectedMessage.id}
                            </p>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-semibold text-gray-500">
                                MESSAGE STATUS
                            </label>

                            <select
                                value={selectedMessage.status}
                                disabled={updatingStatus}
                                onChange={(e) =>
                                    handleStatusChange(
                                        selectedMessage.id,
                                        e.target.value as IContact["status"]
                                    )
                                }
                                className={`min-w-[160px] rounded-xl border border-gray-200 px-4 py-3 text-xs font-bold uppercase outline-none transition focus:border-[#FF4B5F] disabled:cursor-not-allowed disabled:opacity-60 ${getStatusStyle(selectedMessage.status)}`}
                            >
                                <option value="new">New</option>
                                <option value="read">Read</option>
                                <option value="replied">Replied</option>
                                <option value="closed">Closed</option>
                            </select>

                            {updatingStatus && (
                                <p className="flex items-center gap-2 text-xs text-gray-400">
                                    <FaSpinner className="animate-spin" />
                                    Updating status...
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Customer Information */}
                    <div className="mb-6 grid gap-4 sm:grid-cols-2">

                        <div className="rounded-xl bg-[#FFF9F7] p-4">
                            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                                <FaUser className="text-[#FF4B5F]" />
                                Customer Name
                            </div>

                            <p className="font-semibold text-gray-800">
                                {selectedMessage.name}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#FFF9F7] p-4">
                            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                                <FaEnvelope className="text-[#FF4B5F]" />
                                Email Address
                            </div>

                            <p className="break-all font-semibold text-gray-800">
                                {selectedMessage.email}
                            </p>
                        </div>

                        <div className="rounded-xl bg-[#FFF9F7] p-4 sm:col-span-2">
                            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                                <FaCalendar className="text-[#FF4B5F]" />
                                Received At
                            </div>

                            <p className="font-semibold text-gray-800">
                                {formatDate(selectedMessage.created_at)}
                            </p>
                        </div>

                    </div>

                    {/* Customer Message */}
                    <div className="mb-6">
                        <h3 className="mb-3 font-bold text-gray-800">
                            Customer Message
                        </h3>

                        <div className="whitespace-pre-wrap rounded-xl border border-gray-100 bg-[#FFF9F7] p-5 text-sm leading-7 text-gray-600">
                            {selectedMessage.message}
                        </div>
                    </div>

                    {/* Reply Button */}
                    <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            selectedMessage.email
                        )}&su=${encodeURIComponent(`Re: ${selectedMessage.subject}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#FF4B5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#e83d50]"
                    >
                        <FaPaperPlane />
                        Reply via Gmail
                    </a>

                </div>
            ) : (
                <>

                    {/* Search */}
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">

                        <FaSearch className="text-gray-400" />

                        <input
                            type="text"
                            placeholder="Search name, email or subject..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                        />

                    </div>

                    {/* Messages Table */}
                    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                        {loading ? (

                            <div className="flex min-h-60 items-center justify-center gap-3 text-sm text-gray-500">
                                <FaSpinner className="animate-spin text-xl text-[#FF4B5F]" />
                                Loading messages...
                            </div>

                        ) : filteredMessages.length === 0 ? (

                            <div className="flex min-h-60 flex-col items-center justify-center px-4 text-center">
                                <FaEnvelope className="mb-4 text-4xl text-gray-300" />

                                <h3 className="font-bold text-gray-700">
                                    No Messages Found
                                </h3>

                                <p className="mt-2 text-sm text-gray-400">
                                    Customer messages will appear here.
                                </p>
                            </div>

                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full min-w-[700px] text-left">

                                    <thead className="bg-[#FFF3F1]">
                                        <tr className="text-xs font-bold uppercase tracking-wide text-gray-600">
                                            <th className="px-5 py-4">Customer</th>
                                            <th className="px-5 py-4">Subject</th>
                                            <th className="px-5 py-4">Date</th>
                                            <th className="px-5 py-4">Status</th>
                                            <th className="px-5 py-4 text-center">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">

                                        {filteredMessages.map((item) => (

                                            <tr
                                                key={item.id}
                                                className="transition hover:bg-[#FFFAF9]"
                                            >

                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-gray-800">
                                                        {item.name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {item.email}
                                                    </p>
                                                </td>

                                                <td className="max-w-[220px] truncate px-5 py-4 text-sm text-gray-600">
                                                    {item.subject}
                                                </td>

                                                <td className="px-5 py-4 text-xs text-gray-500">
                                                    {formatDate(item.created_at)}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1.5 text-[11px] font-bold uppercase ${getStatusStyle(item.status)}`}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-center">

                                                    <button
                                                        onClick={() => setSelectedMessage(item)}
                                                        title="View Message"
                                                        className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#FFDBD7] px-3 text-xs font-semibold text-[#FF4B5F] transition hover:bg-[#FF4B5F] hover:text-white"
                                                    >
                                                        <FaEye />
                                                        View
                                                    </button>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </>
            )}

        </section>
    );
}
