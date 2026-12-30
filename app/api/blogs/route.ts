
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { verifyAdmin } from "@/lib/verify-admin";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ========================================
// GET - Public: Fetch All Blogs
// ========================================
export async function GET() {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("blog")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            return NextResponse.json(
                {
                    status: false,
                    message: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            status: true,
            data,
        });

    } catch (error) {
        console.log("Blog API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Internal Server Error",
            },
            { status: 500 }
        );
    }
}

// ========================================
// POST - Admin Only: Add New Blog
// ========================================
export async function POST(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const formData = await req.formData();

        const title = formData.get("title");
        const description = formData.get("description");
        const image = formData.get("image");

        // Title Validation
        if (
            typeof title !== "string" ||
            !title.trim()
        ) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Blog title is required!",
                },
                { status: 400 }
            );
        }

        // Description Validation
        if (
            typeof description !== "string" ||
            !description.replace(/<[^>]*>/g, "").trim()
        ) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Blog description is required!",
                },
                { status: 400 }
            );
        }

        // Image Validation
        if (!(image instanceof File) || image.size === 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Blog image is required!",
                },
                { status: 400 }
            );
        }

        // Upload Image to Cloudinary
        const uploadedImage = await uploadToCloudinary(image, {
            folder: "guzal-kids/blogs",
        });

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Insert Blog into Supabase
        const { data, error } = await db
            .from("blog")
            .insert([
                {
                    title: title.trim(),
                    description,
                    image: uploadedImage.url,
                },
            ])
            .select()
            .single();

        if (error) {
            console.error("Blog Insert Error:", error);

            return NextResponse.json(
                {
                    status: false,
                    message: "Failed to add blog!",
                    error: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                status: true,
                message: "Blog added successfully!",
                data,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Blog POST API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Internal Server Error!",
            },
            { status: 500 }
        );
    }
}

// ========================================
// DELETE - Admin Only: Delete Blog
// ========================================
export async function DELETE(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const id = req.nextUrl.searchParams.get("id");

        if (!id || isNaN(Number(id)) || Number(id) <= 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Valid Blog ID is required.",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { error } = await db
            .from("blog")
            .delete()
            .eq("id", Number(id));

        if (error) {
            return NextResponse.json(
                {
                    status: false,
                    message: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            status: true,
            message: "Blog deleted successfully!",
        });

    } catch (error) {
        console.error("Delete Blog API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Something went wrong!",
            },
            { status: 500 }
        );
    }
}
