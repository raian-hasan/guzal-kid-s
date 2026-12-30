
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

import {
    FaSearch,
    FaBell,
    FaUser,
} from "react-icons/fa";

export default async function AdminHeader() {
    // Get logged-in admin session
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    // Logged-in admin information
    const adminName = session?.user?.name || "Admin";
    const adminEmail = session?.user?.email || "Administrator";

    return (
        <header className="flex min-h-[80px] items-center justify-between gap-[20px] border-b border-[#F0D8D5] bg-white px-[25px] sm:px-[35px]">

            {/* Page Title */}
            <div>
                <h2 className="font-exo text-[21px] font-bold text-[#222] sm:text-[25px]">
                    Dashboard
                </h2>

                <p className="text-[12px] text-gray-400 sm:text-[13px]">
                    Welcome back to Guzal Kids!
                </p>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-[12px] sm:gap-[20px]">

                {/* Search */}
                <button
                    type="button"
                    aria-label="Search"
                    className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#FFF1EF] text-gray-600 transition-colors hover:text-[#FF4B5F]"
                >
                    <FaSearch />
                </button>

                {/* Notification */}
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#FFF1EF] text-gray-600 transition-colors hover:text-[#FF4B5F]"
                >
                    <FaBell />

                    <span className="absolute top-[8px] right-[8px] h-[7px] w-[7px] rounded-full bg-[#FF4B5F]" />
                </button>

                {/* Logged In Admin Profile */}
                <div className="flex items-center gap-[10px] border-l border-gray-100 pl-[15px] sm:pl-[20px]">

                    {/* Profile Icon */}
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#FFDBD7] text-[#FF4B5F]">
                        <FaUser />
                    </div>

                    {/* Admin Information */}
                    <div className="hidden min-w-0 sm:block">
                        <h4 className="max-w-[150px] truncate text-[13px] font-semibold text-[#222]">
                            {adminName}
                        </h4>

                        <p className="max-w-[180px] truncate text-[11px] text-gray-400">
                            {adminEmail}
                        </p>
                    </div>

                </div>

            </div>

        </header>
    );
}
