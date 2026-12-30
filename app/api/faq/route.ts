
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";

import { createClient } from "@/utils/supabase/server";
import { verifyAdmin } from "@/lib/verify-admin";


const faqSchema = z.object({
    question: z
        .string()
        .trim()
        .min(5, "Question must be at least 5 characters")
        .max(300, "Question cannot exceed 300 characters"),

    answer: z
        .string()
        .trim()
        .min(10, "Answer must be at least 10 characters")
        .max(5000, "Answer cannot exceed 5000 characters"),
});

// GET: Fetch all FAQs
export async function GET() {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("faq")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            return NextResponse.json(
                {
                    success: false,
                    message: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "FAQs fetched successfully",
                data,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("GET FAQ Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch FAQs",
            },
            { status: 500 }
        );
    }
}

// POST: Create FAQ
export async function POST(req: NextRequest) {
    try {
        // Verify admin
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        // Get request body
        const body = await req.json();

        // Validate data
        const validation = faqSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Validation failed",
                    errors: validation.error.flatten().fieldErrors,
                },
                { status: 400 }
            );
        }

        const { question, answer } = validation.data;

        // Supabase connection
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Insert FAQ
        const { data, error } = await db
            .from("faq")
            .insert({
                question,
                answer,
            })
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                {
                    success: false,
                    message: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "FAQ created successfully",
                data,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("POST FAQ Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to create FAQ",
            },
            { status: 500 }
        );
    }
}


// DELETE FAQ
export async function DELETE(req: NextRequest) {
    try {
        // Admin authentication
        const { authorized, response } = await verifyAdmin(req);

        if (!authorized) {
            return response;
        }

        // Get FAQ ID from query params
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id || !/^\d+$/.test(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Valid FAQ ID is required",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);


        // Delete FAQ
        const { data, error } = await db
            .from("faq")
            .delete()
            .eq("id", Number(id))
            .select();

        if (error) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Failed to delete FAQ",
                    error: error.message,
                },
                { status: 500 }
            );
        }

        if (!data || data.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "FAQ not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "FAQ deleted successfully",
        });

    } catch (error) {
        console.error("Delete FAQ Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
