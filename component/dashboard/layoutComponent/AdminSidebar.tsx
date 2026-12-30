
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";

import { authClient } from "@/lib/auth-client";

import { FaEnvelope, FaPlus } from "react-icons/fa";
import {
    FaGauge,
    FaBox,
    FaCartShopping,
    FaNewspaper,
    FaGear,
    FaArrowRightFromBracket,
    FaCircleQuestion,
} from "react-icons/fa6";

import { TbCardsFilled } from "react-icons/tb";

const menuItems = [
    { name: "Dashboard", href: "/admin", icon: FaGauge },
    { name: "Add Product", href: "/admin/products/create", icon: FaPlus },
    { name: "Products", href: "/admin/products/index", icon: FaBox },
    { name: "Gift Cards", href: "/admin/gift-card", icon: TbCardsFilled },
    { name: "Orders", href: "/admin/orders", icon: FaCartShopping },
    { name: "FAQs", href: "/admin/faq", icon: FaCircleQuestion },
    { name: "Blogs", href: "/admin/blog/index", icon: FaNewspaper },
    { name: "Contact", href: "/admin/contact", icon: FaEnvelope },
    { name: "Settings", href: "/admin/settings", icon: FaGear },
];
export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const [loading, setLoading] = useState(false);

    // Logout Function
    const handleLogout = async () => {
        if (loading) return;

        try {
            setLoading(true);

            const { error } = await authClient.signOut();

            if (error) {
                toast.error(error.message || "Logout failed!");
                return;
            }

            toast.success("Logged out successfully!");

            router.replace("/login");
            router.refresh();

        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <aside className="flex h-screen w-[260px] shrink-0 flex-col border-r border-[#F0D8D5] bg-white px-[20px] py-[25px]">

            {/* Logo */}
            <Link
                href="/admin"
                className="mb-[40px] flex items-center gap-[10px] px-[10px] no-underline"
            >
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[13px] bg-[#FF4B5F] text-[22px] font-bold text-white">
                    G
                </div>

                <div>
                    <h2 className="font-exo text-[23px] font-bold text-[#222]">
                        Guzal Kids
                    </h2>

                    <p className="text-[11px] tracking-[1px] text-gray-400">
                        ADMIN PANEL
                    </p>
                </div>
            </Link>

            {/* Menu */}
            <div className="flex-1 overflow-y-auto">

                <p className="mb-[15px] px-[12px] text-[11px] font-bold uppercase tracking-[1.5px] text-gray-400">
                    Main Menu
                </p>

                <nav className="flex flex-col gap-[7px]">

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const active =
                            item.href === "/admin"
                                ? pathname === "/admin"
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-[13px] rounded-[12px] px-[14px] py-[13px] text-[14px] font-medium no-underline transition-all duration-300 ${active
                                    ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                    : "text-gray-500 hover:bg-[#FFF1EF] hover:text-[#FF4B5F]"
                                    }`}
                            >
                                <Icon className="text-[16px]" />
                                {item.name}
                            </Link>
                        );
                    })}

                </nav>
            </div>

            {/* Logout */}
            <button
                type="button"
                onClick={handleLogout}
                disabled={loading}
                className="mt-[20px] flex w-full items-center gap-[13px] rounded-[12px] px-[14px] py-[13px] text-[14px] font-medium text-gray-500 transition-all duration-300 hover:bg-[#FFF1EF] hover:text-[#FF4B5F] disabled:cursor-not-allowed disabled:opacity-50"
            >
                <FaArrowRightFromBracket />

                {loading ? "Logging out..." : "Logout"}
            </button>

        </aside>
    );
}
