
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { toast } from "react-toastify";

import {
    FaArrowLeft,
    FaBox,
    FaCalendar,

    FaClock,
    FaCreditCard,
    FaEnvelope,
    FaLocationDot,
    FaPhone,
    FaTruck,
    FaUser,
    FaNoteSticky,
    FaRotate,
} from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";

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

const orderStatuses = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
];

const paymentStatuses = ["unpaid", "paid", "refunded"];

const orderStatusStyles: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    shipped: "bg-indigo-100 text-indigo-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
};

const paymentStatusStyles: Record<string, string> = {
    unpaid: "bg-amber-100 text-amber-700",
    paid: "bg-green-100 text-green-700",
    refunded: "bg-red-100 text-red-700",
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
};

export default function OrderDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const [order, setOrder] = useState<IOrder | null>(null);
    const [loading, setLoading] = useState(true);

    const [newStatus, setNewStatus] = useState("");
    const [newPaymentStatus, setNewPaymentStatus] = useState("");

    const [updatingOrder, setUpdatingOrder] = useState(false);
    const [updatingPayment, setUpdatingPayment] = useState(false);

    useEffect(() => {
        if (!id) return;

        let isCurrentRequest = true;

        const fetchOrder = async () => {
            try {
                const res = await axios.get(`/api/orders/${id}`);

                if (isCurrentRequest && res.data.status) {
                    setOrder(res.data.order);
                    setNewStatus(res.data.order.order_status || "pending");
                    setNewPaymentStatus(
                        res.data.order.payment_status || "unpaid"
                    );
                }
            } catch (error) {
                if (isCurrentRequest) {
                    console.error(error);
                    toast.error("Failed to load order details");
                }
            } finally {
                if (isCurrentRequest) setLoading(false);
            }
        };

        void fetchOrder();

        return () => {
            isCurrentRequest = false;
        };
    }, [id]);

    // Calculate Amount
    const subtotal =
        order?.products?.reduce(
            (total, product) =>
                total +
                (Number(product.total_price) ||
                    Number(product.price) * Number(product.quantity)),
            0
        ) || 0;

    const deliveryCharge =
        order?.deliveryArea?.toLowerCase() === "dhaka" ? 60 : 120;

    const grandTotal = subtotal + deliveryCharge;

    // Update Order Status
    const handleUpdateOrderStatus = async () => {
        if (!order || newStatus === order.order_status) return;

        try {
            setUpdatingOrder(true);

            const res = await axios.patch(`/api/orders/${id}`, {
                order_status: newStatus,
            });

            if (res.data.status) {
                setOrder(res.data.order);
                toast.success("Order status updated successfully");
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to update order status");
        } finally {
            setUpdatingOrder(false);
        }
    };

    // Update Payment Status
    const handleUpdatePaymentStatus = async () => {
        if (!order || newPaymentStatus === order.payment_status) return;

        try {
            setUpdatingPayment(true);

            const res = await axios.patch(`/api/orders/${id}`, {
                payment_status: newPaymentStatus,
            });

            if (res.data.status) {
                setOrder(res.data.order);
                toast.success("Payment status updated successfully");
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to update payment status");
        } finally {
            setUpdatingPayment(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[70vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FF4B5F] border-t-transparent" />
            </div>
        );
    }

    if (!order) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
                <FaBox className="mb-4 text-5xl text-gray-300" />
                <h2 className="text-xl font-bold text-gray-800">
                    Order Not Found
                </h2>

                <Link
                    href="/admin/orders"
                    className="mt-5 rounded-xl bg-[#FF4B5F] px-6 py-3 font-semibold text-white"
                >
                    Back to Orders
                </Link>
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFF9F7] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <Link
                        href="/admin/orders"
                        className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#FF4B5F]"
                    >
                        <FaArrowLeft />
                        Back to Orders
                    </Link>

                    <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        Order Details
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage and view your order information.
                    </p>
                </div>

                <div className="rounded-xl border border-[#FFDBD7] bg-white px-5 py-3">
                    <p className="text-xs font-medium text-gray-400">
                        ORDER ID
                    </p>
                    <p className="text-lg font-bold text-[#FF4B5F]">
                        #{order.id}
                    </p>
                </div>
            </div>

            {/* Order Overview */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm text-gray-500">Order Date</p>
                        <FaCalendar className="text-[#FF4B5F]" />
                    </div>

                    <h3 className="font-bold text-gray-800">
                        {formatDate(order.created_at)}
                    </h3>
                </div>

                <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm text-gray-500">Order Status</p>
                        <FaTruck className="text-[#FF4B5F]" />
                    </div>

                    <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-bold capitalize ${orderStatusStyles[
                            order.order_status || "pending"
                        ] || "bg-gray-100 text-gray-600"
                            }`}
                    >
                        {order.order_status || "pending"}
                    </span>
                </div>

                <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm text-gray-500">Payment Status</p>
                        <FaCreditCard className="text-[#FF4B5F]" />
                    </div>

                    <span
                        className={`inline-block rounded-full px-3 py-1 text-sm font-bold capitalize ${paymentStatusStyles[
                            order.payment_status || "unpaid"
                        ] || "bg-gray-100 text-gray-600"
                            }`}
                    >
                        {order.payment_status || "unpaid"}
                    </span>
                </div>

                <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                    <div className="mb-3 flex items-center justify-between">
                        <p className="text-sm text-gray-500">Grand Total</p>
                        <FaBox className="text-[#FF4B5F]" />
                    </div>

                    <h3 className="text-2xl font-bold text-[#FF4B5F]">
                        ${grandTotal.toFixed(2)}
                    </h3>
                </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">

                {/* Left Side */}
                <div className="space-y-6 xl:col-span-2">

                    {/* Customer Information */}
                    <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5 sm:p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                <FaUser />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    Customer Information
                                </h2>
                                <p className="text-xs text-gray-400">
                                    Customer contact and delivery details
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Full Name
                                </p>
                                <p className="font-semibold text-gray-800">
                                    {order.customer?.fullName || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Email Address
                                </p>
                                <p className="flex items-center gap-2 break-all font-medium text-gray-700">
                                    <FaEnvelope className="shrink-0 text-[#FF4B5F]" />
                                    {order.customer?.email || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Phone Number
                                </p>
                                <p className="flex items-center gap-2 font-medium text-gray-700">
                                    <FaPhone className="text-[#FF4B5F]" />
                                    {order.customer?.phone || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    City
                                </p>
                                <p className="font-medium text-gray-700">
                                    {order.customer?.city || "N/A"}
                                </p>
                            </div>

                            <div className="sm:col-span-2">
                                <p className="mb-1 text-xs text-gray-400">
                                    Delivery Address
                                </p>

                                <p className="flex items-start gap-2 font-medium text-gray-700">
                                    <FaLocationDot className="mt-1 shrink-0 text-[#FF4B5F]" />
                                    {order.customer?.address || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Postal Code
                                </p>
                                <p className="font-medium text-gray-700">
                                    {order.customer?.postalCode || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Delivery Area
                                </p>
                                <p className="font-semibold capitalize text-gray-700">
                                    {order.deliveryArea || "N/A"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Ordered Products */}
                    <div className="overflow-hidden rounded-2xl border border-[#FFE6E2] bg-white">
                        <div className="flex items-center gap-3 border-b border-gray-100 p-5">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                <FaBox />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-800">
                                    Ordered Products
                                </h2>
                                <p className="text-xs text-gray-400">
                                    {order.products?.length || 0} product(s)
                                </p>
                            </div>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {order.products?.map((product, index) => (
                                <div
                                    key={`${product.product_id}-${index}`}
                                    className="flex flex-wrap items-center gap-4 p-5"
                                >
                                    <img
                                        src={product.main_image}
                                        alt={product.title}
                                        className="h-20 w-20 rounded-xl border border-gray-100 object-cover"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-gray-800">
                                            {product.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Product ID: #{product.product_id}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Quantity: {product.quantity}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-bold text-gray-800">
                                            ${Number(product.total_price).toFixed(2)}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            ${Number(product.price).toFixed(2)} each
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Price Summary */}
                        <div className="border-t border-gray-100 bg-[#FFFCFB] p-5">
                            <div className="ml-auto max-w-sm space-y-3">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Delivery Charge</span>
                                    <span>${deliveryCharge.toFixed(2)}</span>
                                </div>

                                <div className="flex justify-between border-t border-dashed border-gray-200 pt-3 text-lg font-bold text-gray-800">
                                    <span>Grand Total</span>
                                    <span className="text-[#FF4B5F]">
                                        ${grandTotal.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Note */}
                    {order.orderNote && (
                        <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                            <div className="mb-3 flex items-center gap-3">
                                <FaNoteSticky className="text-[#FF4B5F]" />
                                <h2 className="font-bold text-gray-800">
                                    Customer Order Note
                                </h2>
                            </div>

                            <p className="rounded-xl bg-[#FFF9F7] p-4 text-sm leading-7 text-gray-600">
                                {order.orderNote}
                            </p>
                        </div>
                    )}
                </div>

                {/* Right Side */}
                <div className="space-y-6">

                    {/* Order Status Management */}
                    <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                <FaTruck />
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-800">
                                    Order Status
                                </h2>
                                <p className="text-xs text-gray-400">
                                    Update delivery progress
                                </p>
                            </div>
                        </div>

                        <label className="mb-2 block text-sm font-semibold text-gray-600">
                            Select Status
                        </label>

                        <select
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FF4B5F]"
                        >
                            {orderStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleUpdateOrderStatus}
                            disabled={
                                updatingOrder ||
                                newStatus === order.order_status
                            }
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#e83c50] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {updatingOrder ? (
                                <>
                                    <FaRotate className="animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <FaCheckCircle />
                                    Update Order Status
                                </>
                            )}
                        </button>
                    </div>

                    {/* Payment Status Management */}
                    <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                        <div className="mb-5 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0ED] text-[#FF4B5F]">
                                <FaCreditCard />
                            </div>

                            <div>
                                <h2 className="font-bold text-gray-800">
                                    Payment Status
                                </h2>
                                <p className="text-xs text-gray-400">
                                    Manage payment information
                                </p>
                            </div>
                        </div>

                        <label className="mb-2 block text-sm font-semibold text-gray-600">
                            Select Payment Status
                        </label>

                        <select
                            value={newPaymentStatus}
                            onChange={(e) =>
                                setNewPaymentStatus(e.target.value)
                            }
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#FF4B5F]"
                        >
                            {paymentStatuses.map((status) => (
                                <option key={status} value={status}>
                                    {status.charAt(0).toUpperCase() + status.slice(1)}
                                </option>
                            ))}
                        </select>

                        <button
                            onClick={handleUpdatePaymentStatus}
                            disabled={
                                updatingPayment ||
                                newPaymentStatus === order.payment_status
                            }
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {updatingPayment ? (
                                <>
                                    <FaRotate className="animate-spin" />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <FaCheckCircle />
                                    Update Payment Status
                                </>
                            )}
                        </button>
                    </div>

                    {/* Payment Information */}
                    <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                        <div className="mb-5 flex items-center gap-3">
                            <FaCreditCard className="text-xl text-[#FF4B5F]" />

                            <h2 className="font-bold text-gray-800">
                                Payment Information
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Payment Method
                                </p>
                                <p className="font-semibold capitalize text-gray-700">
                                    {order.paymentMethod || "N/A"}
                                </p>
                            </div>

                            <div>
                                <p className="mb-1 text-xs text-gray-400">
                                    Payment Status
                                </p>

                                <span
                                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold capitalize ${paymentStatusStyles[
                                        order.payment_status || "unpaid"
                                    ] || "bg-gray-100 text-gray-600"
                                        }`}
                                >
                                    {order.payment_status || "unpaid"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Order Timeline Information */}
                    <div className="rounded-2xl border border-[#FFE6E2] bg-white p-5">
                        <div className="mb-4 flex items-center gap-3">
                            <FaClock className="text-xl text-[#FF4B5F]" />
                            <h2 className="font-bold text-gray-800">
                                Order Information
                            </h2>
                        </div>

                        <p className="text-sm text-gray-500">
                            This order was placed on:
                        </p>

                        <p className="mt-2 font-semibold text-gray-800">
                            {formatDate(order.created_at)}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
