
import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

import AdminSidebar from "@/component/dashboard/layoutComponent/AdminSidebar";
import AdminHeader from "@/component/dashboard/layoutComponent/AdminHeader";

// Allow dynamic blocking rendering
export const instant = false;

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // Check Better Auth Session
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    // Redirect if not logged in
    if (!session) {
        redirect("/login");
    }

    // Check Admin Role
    if (session.user.role !== "admin") {
        redirect("/login");
    }

    return (
        <div className="flex min-h-screen bg-[#FFFAF9]">

            {/* Sidebar */}
            <Suspense
                fallback={
                    <aside className="hidden h-screen w-[260px] shrink-0 animate-pulse bg-white md:block" />
                }
            >
                <AdminSidebar />
            </Suspense>

            {/* Main Content */}
            <div className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <Suspense
                    fallback={
                        <header className="h-[70px] w-full shrink-0 animate-pulse border-b border-[#F0D8D5] bg-white" />
                    }
                >
                    <AdminHeader />
                </Suspense>

                {/* Page Content */}
                <main className="min-w-0 flex-1 p-4 sm:p-6">
                    {children}
                </main>

            </div>
        </div>
    );
}
