
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { FaCheckCircle, FaSearch } from "react-icons/fa";
import {
    FaBoxOpen,
    FaClock,
    FaXmark,
    FaEye,
    FaChevronLeft,
    FaChevronRight,
    FaPhone,
    FaEnvelope,
    FaLocationDot,
    FaCalendarDays,
    FaCreditCard,
    FaSpinner,
    FaTruck,
    FaRotate,
} from "react-icons/fa6";
import { toast } from "react-toastify";

type IOrderProduct = {
    product_id: number;
    title: string;
    main_image: string;
    quantity: number;
    price: number;
    total_price: number;
};

type ICustomer = {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode?: string;
};

type IOrder = {
    id: number;
    customer: ICustomer;
    products: IOrderProduct[];
    deliveryArea: string;
    paymentMethod: string;
    payment_status: string;
    order_status: string;
    orderNote: string | null;
    created_at: string;
};

const ITEMS_PER_PAGE = 5;

const orderStatusOptions = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
];

const paymentStatusOptions = [
    "unpaid",
    "paid",
    "refunded",
];

const statusStyles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    shipped: "bg-indigo-100 text-indigo-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const paymentStyles: Record<string, string> = {
    unpaid: "bg-amber-100 text-amber-700",
    paid: "bg-green-100 text-green-700",
    refunded: "bg-purple-100 text-purple-700",
};

const formatStatus = (status: string) => {
    return status?.charAt(0).toUpperCase() + status?.slice(1);
};

const getOrderTotal = (order: IOrder) => {
    const subtotal = order.products?.reduce(
        (total, product) =>
            total +
            (Number(product.total_price) ||
                Number(product.price) * Number(product.quantity)),
        0
    ) || 0;

    const deliveryCharge =
        order.deliveryArea?.toLowerCase() === "dhaka" ? 60 : 120;

    return subtotal + deliveryCharge;
};

export default function OrdersPage() {
    const [orders, setOrders] = useState<IOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);

    // Status Update States
    const [newStatus, setNewStatus] = useState("");
    const [newPaymentStatus, setNewPaymentStatus] = useState("");
    const [updatingOrder, setUpdatingOrder] = useState(false);
    const [updatingPayment, setUpdatingPayment] = useState(false);

    // Fetch Orders
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);

                const response = await fetch("/api/orders");
                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to fetch orders"
                    );
                }

                setOrders(result.orders || []);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load orders");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    // Summary
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => (order.order_status || "pending") === "pending"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.order_status === "delivered"
    ).length;

    const cancelledOrders = orders.filter(
        (order) => order.order_status === "cancelled"
    ).length;

    // Search and Filter
    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                String(order.id).includes(searchText) ||
                order.customer?.fullName?.toLowerCase().includes(searchText) ||
                order.customer?.phone?.toLowerCase().includes(searchText) ||
                order.customer?.email?.toLowerCase().includes(searchText);

            const matchesStatus =
                statusFilter === "all" ||
                (order.order_status || "pending") === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [orders, search, statusFilter]);

    // Pagination
    const totalPages = Math.ceil(
        filteredOrders.length / ITEMS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const currentOrders = filteredOrders.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleFilter = (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Open Order Details
    const handleOpenOrder = (order: IOrder) => {
        setSelectedOrder(order);

        setNewStatus(order.order_status || "pending");
        setNewPaymentStatus(order.payment_status || "unpaid");
    };

    // Update Order in Local State
    const updateLocalOrder = (updatedOrder: IOrder) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === updatedOrder.id
                    ? updatedOrder
                    : order
            )
        );

        setSelectedOrder(updatedOrder);
        setNewStatus(updatedOrder.order_status || "pending");
        setNewPaymentStatus(updatedOrder.payment_status || "unpaid");
    };

    // Update Order Status
    const handleUpdateOrderStatus = async () => {
        if (!selectedOrder) return;

        if (newStatus === (selectedOrder.order_status || "pending")) {
            toast.info("No status changes found");
            return;
        }

        try {
            setUpdatingOrder(true);

            const response = await fetch(
                `/api/orders/${selectedOrder.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        order_status: newStatus,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to update order status"
                );
            }

            updateLocalOrder(result.order);

            toast.success("Order status updated successfully!");

        } catch (error) {
            console.error(error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update order status"
            );
        } finally {
            setUpdatingOrder(false);
        }
    };

    // Update Payment Status
    const handleUpdatePaymentStatus = async () => {
        if (!selectedOrder) return;

        if (
            newPaymentStatus ===
            (selectedOrder.payment_status || "unpaid")
        ) {
            toast.info("No payment status changes found");
            return;
        }

        try {
            setUpdatingPayment(true);

            const response = await fetch(
                `/api/orders/${selectedOrder.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        payment_status: newPaymentStatus,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(
                    result.message || "Failed to update payment status"
                );
            }

            updateLocalOrder(result.order);

            toast.success("Payment status updated successfully!");

        } catch (error) {
            console.error(error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update payment status"
            );
        } finally {
            setUpdatingPayment(false);
        }
    };

    const summaryCards = [
        {
            title: "Total Orders",
            value: totalOrders,
            icon: FaBoxOpen,
            color: "bg-[#FFDBD7] text-[#FF4B5F]",
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: FaClock,
            color: "bg-amber-100 text-amber-600",
        },
        {
            title: "Delivered Orders",
            value: deliveredOrders,
            icon: FaCheckCircle,
            color: "bg-green-100 text-green-600",
        },
        {
            title: "Cancelled Orders",
            value: cancelledOrders,
            icon: FaXmark,
            color: "bg-red-100 text-red-600",
        },
    ];

    return (
        <section className="min-h-screen bg-[#FFF9F8] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#222]">
                    Orders
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Manage and track all your customer orders.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                {summaryCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="bg-white border border-[#F0D8D5] rounded-2xl p-5 flex items-center justify-between"
                        >
                            <div>
                                <p className="text-sm text-gray-500 font-medium">
                                    {card.title}
                                </p>

                                <h2 className="text-3xl font-bold text-[#222] mt-2">
                                    {card.value}
                                </h2>
                            </div>

                            <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}
                            >
                                <Icon className="text-xl" />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-2xl border border-[#F0D8D5] overflow-hidden">

                {/* Table Header */}
                <div className="p-5 sm:p-6 border-b border-[#F0D8D5]">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                        <div>
                            <h2 className="text-lg font-bold text-[#222]">
                                All Orders
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                {filteredOrders.length} orders found
                            </p>
                        </div>

                        {/* Search and Filter */}
                        <div className="flex flex-col sm:flex-row gap-3">

                            <div className="relative">
                                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    className="w-full sm:w-64 pl-10 pr-4 py-3 border border-[#F0D8D5] rounded-xl text-sm outline-none focus:border-[#FF4B5F]"
                                />
                            </div>

                            <select
                                value={statusFilter}
                                onChange={(e) => handleFilter(e.target.value)}
                                className="px-4 py-3 border border-[#F0D8D5] rounded-xl text-sm outline-none focus:border-[#FF4B5F] bg-white"
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>

                        </div>
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <FaSpinner className="text-3xl text-[#FF4B5F] animate-spin" />

                        <p className="text-sm text-gray-500 mt-4">
                            Loading orders...
                        </p>
                    </div>
                ) : currentOrders.length === 0 ? (
                    <div className="text-center py-20 px-4">
                        <FaBoxOpen className="text-5xl text-[#FFDBD7] mx-auto mb-4" />

                        <h3 className="text-lg font-bold text-gray-700">
                            No Orders Found
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Try changing your search or filter.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Responsive Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[950px] text-left">

                                <thead className="bg-[#FFF9F8]">
                                    <tr className="text-xs uppercase tracking-wider text-gray-500">
                                        <th className="px-6 py-4 font-semibold">
                                            Order ID
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Customer
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Products
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Amount
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Payment
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Status
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Date
                                        </th>

                                        <th className="px-6 py-4 font-semibold text-center">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#F0D8D5]">
                                    {currentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="hover:bg-[#FFF9F8] transition-colors"
                                        >
                                            <td className="px-6 py-5">
                                                <span className="font-bold text-[#FF4B5F]">
                                                    #ORD-{order.id}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <p className="font-semibold text-gray-800">
                                                    {order.customer?.fullName || "N/A"}
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {order.customer?.phone || "N/A"}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="text-sm text-gray-700">
                                                    {order.products?.length || 0} Products
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="font-bold text-gray-800">
                                                    ${getOrderTotal(order).toFixed(2)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="text-sm font-medium text-gray-600 capitalize">
                                                    {order.paymentMethod || "N/A"}
                                                </span>

                                                <p className="text-xs text-gray-400 mt-1 capitalize">
                                                    {order.payment_status || "unpaid"}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span
                                                    className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles[order.order_status || "pending"] ||
                                                        "bg-gray-100 text-gray-600"
                                                        }`}
                                                >
                                                    {formatStatus(order.order_status || "pending")}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="text-sm text-gray-600">
                                                    {formatDate(order.created_at)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5 text-center">
                                                <button

                                                    onClick={() => handleOpenOrder(order)}
                                                    className="inline-flex items-center justify-center rounded-lg bg-[#FFDBD7] px-4 py-2 text-sm font-semibold text-[#FF4B5F] transition-all hover:bg-[#FF4B5F] hover:text-white"
                                                    title="View Order"
                                                >
                                                    View Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-5 border-t border-[#F0D8D5] flex flex-col sm:flex-row items-center justify-between gap-4">

                            <p className="text-sm text-gray-500">
                                Showing {startIndex + 1} -{" "}
                                {Math.min(
                                    startIndex + ITEMS_PER_PAGE,
                                    filteredOrders.length
                                )}{" "}
                                of {filteredOrders.length} orders
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((prev) => prev - 1)}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#F0D8D5] disabled:opacity-40 hover:bg-[#FFF9F8]"
                                >
                                    <FaChevronLeft className="text-xs" />
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, index) => index + 1
                                ).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${currentPage === page
                                            ? "bg-[#FF4B5F] text-white"
                                            : "border border-[#F0D8D5] text-gray-600 hover:bg-[#FFF9F8]"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    disabled={
                                        currentPage === totalPages ||
                                        totalPages === 0
                                    }
                                    onClick={() => setCurrentPage((prev) => prev + 1)}
                                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#F0D8D5] disabled:opacity-40 hover:bg-[#FFF9F8]"
                                >
                                    <FaChevronRight className="text-xs" />
                                </button>
                            </div>

                        </div>
                    </>
                )}
            </div>

            {/* Order Details Modal */}
            {selectedOrder && (
                <div
                    onClick={() => setSelectedOrder(null)}
                    className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl"
                    >
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white p-5 border-b border-[#F0D8D5] flex items-center justify-between z-10">
                            <div>
                                <h2 className="text-xl font-bold text-[#222]">
                                    Order Details
                                </h2>

                                <p className="text-sm text-[#FF4B5F] font-semibold mt-1">
                                    #ORD-{selectedOrder.id}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedOrder(null)}
                                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FFF9F8] text-gray-500 hover:bg-[#FFDBD7] hover:text-[#FF4B5F]"
                            >
                                <FaXmark />
                            </button>
                        </div>

                        <div className="p-5 sm:p-6 space-y-6">

                            {/* Customer Information */}
                            <div>
                                <h3 className="font-bold text-gray-800 mb-4">
                                    Customer Information
                                </h3>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <FaBoxOpen className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Full Name
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700">
                                                {selectedOrder.customer?.fullName || "N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaPhone className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Phone
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700">
                                                {selectedOrder.customer?.phone || "N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaEnvelope className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Email
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700 break-all">
                                                {selectedOrder.customer?.email || "N/A"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaLocationDot className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Address
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700">
                                                {selectedOrder.customer?.address || "N/A"},
                                                {" "}{selectedOrder.customer?.city || ""}
                                                {" "}{selectedOrder.customer?.postalCode || ""}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaCalendarDays className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Order Date
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700">
                                                {formatDate(selectedOrder.created_at)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaCreditCard className="text-[#FF4B5F] mt-1" />

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Payment Method
                                            </p>

                                            <p className="text-sm font-semibold text-gray-700 capitalize">
                                                {selectedOrder.paymentMethod}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-[#F0D8D5]" />

                            {/* Product Information */}
                            <div>
                                <h3 className="font-bold text-gray-800 mb-4">
                                    Ordered Products
                                </h3>

                                <div className="space-y-3">
                                    {selectedOrder.products?.map((product, index) => (
                                        <div
                                            key={`${product.product_id}-${index}`}
                                            className="flex items-center gap-3 p-3 rounded-xl bg-[#FFF9F8]"
                                        >
                                            <img
                                                src={product.main_image}
                                                alt={product.title}
                                                className="w-16 h-16 rounded-lg object-cover bg-white"
                                            />

                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm font-semibold text-gray-800 line-clamp-2">
                                                    {product.title}
                                                </h4>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    Quantity: {product.quantity}
                                                </p>
                                            </div>

                                            <p className="text-sm font-bold text-[#FF4B5F] whitespace-nowrap">
                                                ${Number(
                                                    product.total_price ||
                                                    product.price * product.quantity
                                                ).toFixed(2)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="border-t border-[#F0D8D5]" />

                            {/* Order Summary */}
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Delivery Area
                                    </span>

                                    <span className="font-semibold capitalize">
                                        {selectedOrder.deliveryArea}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">
                                        Delivery Charge
                                    </span>

                                    <span className="font-semibold">
                                        ${selectedOrder.deliveryArea?.toLowerCase() === "dhaka" ? "60.00" : "120.00"}
                                    </span>
                                </div>

                                <div className="flex justify-between border-t border-[#F0D8D5] pt-4">
                                    <span className="font-bold text-gray-800">
                                        Grand Total
                                    </span>

                                    <span className="text-xl font-bold text-[#FF4B5F]">
                                        ${getOrderTotal(selectedOrder).toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {/* Order Note */}
                            {selectedOrder.orderNote && (
                                <div className="bg-[#FFF9F8] rounded-xl p-4">
                                    <h3 className="font-bold text-sm text-gray-800 mb-2">
                                        Order Note
                                    </h3>

                                    <p className="text-sm text-gray-600">
                                        {selectedOrder.orderNote}
                                    </p>
                                </div>
                            )}

                            {/* Current Status */}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-[#FFF9F8] p-4 rounded-xl">
                                    <p className="text-xs text-gray-500 mb-2">
                                        Order Status
                                    </p>

                                    <span
                                        className={`inline-flex px-3 py-1.5 rounded-full text-xs font-bold ${statusStyles[selectedOrder.order_status || "pending"] ||
                                            "bg-gray-100 text-gray-600"
                                            }`}
                                    >
                                        {formatStatus(selectedOrder.order_status || "pending")}
                                    </span>
                                </div>

                                <div className="bg-[#FFF9F8] p-4 rounded-xl">
                                    <p className="text-xs text-gray-500 mb-2">
                                        Payment Status
                                    </p>

                                    <span
                                        className={`inline-flex px-3 py-1.5 rounded-full text-xs font-bold ${paymentStyles[selectedOrder.payment_status || "unpaid"] ||
                                            "bg-gray-100 text-gray-600"
                                            }`}
                                    >
                                        {formatStatus(selectedOrder.payment_status || "unpaid")}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-[#F0D8D5]" />

                            {/* Manage Order Status */}
                            <div className="bg-[#FFF9F8] rounded-xl p-4 sm:p-5 space-y-4">

                                <div className="flex items-center gap-2">
                                    <FaTruck className="text-[#FF4B5F]" />

                                    <h3 className="font-bold text-gray-800">
                                        Manage Order Status
                                    </h3>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-2">
                                        Select Order Status
                                    </label>

                                    <select
                                        value={newStatus}
                                        onChange={(e) => setNewStatus(e.target.value)}
                                        disabled={updatingOrder}
                                        className="w-full px-4 py-3 rounded-xl border border-[#F0D8D5] bg-white outline-none focus:border-[#FF4B5F] text-sm disabled:opacity-60"
                                    >
                                        {orderStatusOptions.map((status) => (
                                            <option key={status} value={status}>
                                                {formatStatus(status)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    onClick={handleUpdateOrderStatus}
                                    disabled={
                                        updatingOrder ||
                                        newStatus === (selectedOrder.order_status || "pending")
                                    }
                                    className="w-full py-3 rounded-xl bg-[#FF4B5F] text-white font-bold hover:bg-[#e93b50] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                                >
                                    {updatingOrder ? (
                                        <>
                                            <FaSpinner className="animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            <FaRotate />
                                            Update Order Status
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Manage Payment Status */}
                            <div className="bg-[#FFF9F8] rounded-xl p-4 sm:p-5 space-y-4">

                                <div className="flex items-center gap-2">
                                    <FaCreditCard className="text-[#FF4B5F]" />

                                    <h3 className="font-bold text-gray-800">
                                        Manage Payment Status
                                    </h3>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-2">
                                        Select Payment Status
                                    </label>

                                    <select
                                        value={newPaymentStatus}
                                        onChange={(e) =>
                                            setNewPaymentStatus(e.target.value)
                                        }
                                        disabled={updatingPayment}
                                        className="w-full px-4 py-3 rounded-xl border border-[#F0D8D5] bg-white outline-none focus:border-[#FF4B5F] text-sm disabled:opacity-60"
                                    >
                                        {paymentStatusOptions.map((status) => (
                                            <option key={status} value={status}>
                                                {formatStatus(status)}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    onClick={handleUpdatePaymentStatus}
                                    disabled={
                                        updatingPayment ||
                                        newPaymentStatus ===
                                        (selectedOrder.payment_status || "unpaid")
                                    }
                                    className="w-full py-3 rounded-xl bg-gray-800 text-white font-bold hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                                >
                                    {updatingPayment ? (
                                        <>
                                            <FaSpinner className="animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        <>
                                            <FaCreditCard />
                                            Update Payment Status
                                        </>
                                    )}
                                </button>
                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="p-5 border-t border-[#F0D8D5]">
                            <button
                                onClick={() => setSelectedOrder(null)}
                                className="w-full py-3 rounded-xl bg-[#FF4B5F] text-white font-bold hover:bg-[#e93b50] transition-colors"
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}
