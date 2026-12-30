
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

import { cookies } from "next/headers";
import { verifyAdmin } from "@/lib/verify-admin";

// GET: Admin সব Contact Message দেখতে পারবে
export async function GET(req: NextRequest) {
    try {
        // Admin authentication
        const { authorized, response } = await verifyAdmin(req);

        if (!authorized) {
            return response;
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore)

        const { data, error } = await db
            .from("contact")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Fetch Contact Error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Failed to fetch contact messages.",
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data: data || [],
        });

    } catch (error) {
        console.error("Contact GET API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong.",
            },
            { status: 500 }
        );
    }
}


// POST: Customer Contact Message পাঠাবে
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const { name, email, subject, message } = body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !subject.trim() ||
            !message.trim()
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please fill in all fields.",
                },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please enter a valid email address.",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);


        const { error } = await db
            .from("contact")
            .insert({
                name: name.trim(),
                email: email.trim().toLowerCase(),
                subject: subject.trim(),
                message: message.trim(),
                status: "new",
            });

        if (error) {
            console.error("Contact Insert Error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Failed to send your message.",
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Your message has been sent successfully!",
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Contact POST API Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong. Please try again.",
            },
            { status: 500 }
        );
    }
}
