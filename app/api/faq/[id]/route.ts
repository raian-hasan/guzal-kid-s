
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { createClient } from "@/utils/supabase/server";
import { verifyAdmin } from "@/lib/verify-admin";
import { cookies } from "next/headers";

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

// GET SINGLE FAQ
export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Validate FAQ ID
        if (!id || !/^\d+$/.test(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid FAQ ID",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("faq")
            .select("*")
            .eq("id", Number(id))
            .single();

        if (error || !data) {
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
            message: "FAQ fetched successfully",
            data,
        });

    } catch (error) {
        console.error("Get Single FAQ Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}

// UPDATE FAQ
export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        // Verify Admin
        const { authorized, response } = await verifyAdmin(req);

        if (!authorized) {
            return response;
        }

        const { id } = await params;

        // Validate FAQ ID
        if (!id || !/^\d+$/.test(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid FAQ ID",
                },
                { status: 400 }
            );
        }

        // Validate Request Body
        const body = await req.json();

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


        const cookieStore = await cookies();
        const db = createClient(cookieStore);
        // Update FAQ
        const { data, error } = await db
            .from("faq")
            .update({
                question: validation.data.question,
                answer: validation.data.answer,
            })
            .eq("id", Number(id))
            .select()
            .single();

        if (error) {
            if (error.code === "PGRST116") {
                return NextResponse.json(
                    {
                        success: false,
                        message: "FAQ not found",
                    },
                    { status: 404 }
                );
            }

            console.error("Update FAQ Error:", error);

            return NextResponse.json(
                {
                    success: false,
                    message: "Failed to update FAQ",
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "FAQ updated successfully",
            data,
        });

    } catch (error) {
        console.error("Update FAQ Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
