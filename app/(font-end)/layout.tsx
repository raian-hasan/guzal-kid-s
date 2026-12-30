
import { Suspense, type ReactNode } from "react";

import Footer from "@/component/Footer";
import Header from "@/component/Header";

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <>
            {/* Header */}
            <Suspense
                fallback={
                    <header className="h-[80px] w-full animate-pulse bg-white" />
                }
            >
                <Header />
            </Suspense>

            {/* Page Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Footer */}
            <Footer />
        </>
    );
}
