
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { verifyAdmin } from "@/lib/verify-admin";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ========================================
// GET - Public: Fetch Gift Cards
// ========================================
export async function GET(req: NextRequest) {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("gift_card")
            .select("*");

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
                message: "Gift cards fetched successfully!",
                data,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Gift Card GET Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch gift cards",
            },
            { status: 500 }
        );
    }
}

// ========================================
// POST - Admin Only: Add Gift Card
// ========================================
export async function POST(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const formData = await req.formData();

        const title = formData.get("title") as string;
        const image = formData.get("image") as File;

        // Validation
        if (!title?.trim() || !image || image.size === 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Title and image are required",
                },
                { status: 400 }
            );
        }

        // Upload Image to Cloudinary
        const imageUpload = await uploadToCloudinary(image, {
            folder: "guzal-kids/gift-card",
            overwrite: true,
        });

        // Supabase Client
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Insert Gift Card
        const { data: giftCard, error } = await db
            .from("gift_card")
            .insert({
                title: title.trim(),
                image: imageUpload.url,
            })
            .select()
            .single();

        if (error) {
            throw error;
        }

        return NextResponse.json({
            status: true,
            message: "Gift card added successfully",
            data: giftCard,
        });

    } catch (error) {
        console.error("Gift Card POST Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to add gift card",
            },
            { status: 500 }
        );
    }
}

// ========================================
// DELETE - Admin Only: Delete Gift Card
// ========================================
export async function DELETE(req: Request) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        // Get ID
        const { searchParams } = new URL(req.url);
        const id = Number(searchParams.get("id"));

        if (!id || !Number.isInteger(id)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Valid gift card ID is required.",
                },
                { status: 400 }
            );
        }

        // Supabase Client
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Delete Gift Card
        const { data, error } = await db
            .from("gift_card")
            .delete()
            .eq("id", id)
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
                message: "Gift card deleted successfully!",
                data,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Gift Card Delete Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong!",
            },
            { status: 500 }
        );
    }
}

// ========================================
// PUT - Admin Only: Update Gift Card
// ========================================
export async function PUT(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        // Get ID from URL
        const id = req.nextUrl.searchParams.get("id");

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Invalid gift card ID",
                },
                { status: 400 }
            );
        }

        // Get Form Data
        const formData = await req.formData();

        const title = formData.get("title") as string;
        const image = formData.get("image");

        if (!title?.trim()) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Gift card title is required",
                },
                { status: 400 }
            );
        }

        // Supabase Client
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Update Data
        const updateData: {
            title: string;
            image?: string;
        } = {
            title: title.trim(),
        };

        // Upload New Image Only If Selected
        if (image instanceof File && image.size > 0) {
            const imageUpload = await uploadToCloudinary(image, {
                folder: "guzal-kids/gift-card",
                overwrite: true,
            });

            updateData.image = imageUpload.url;
        }

        // Update Gift Card
        const { data, error } = await db
            .from("gift_card")
            .update(updateData)
            .eq("id", Number(id))
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            status: true,
            message: "Gift card updated successfully",
            data,
        });

    } catch (error) {
        console.error("Gift Card PUT Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to update gift card",
            },
            { status: 500 }
        );
    }
}
