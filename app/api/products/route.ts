
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { createClient } from "@/utils/supabase/server";
import { verifyAdmin } from "@/lib/verify-admin";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// ========================================
// GET - Public: Fetch Products
// ========================================
export async function GET(req: NextRequest) {
    try {
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { searchParams } = new URL(req.url);

        const type = searchParams.get("type");
        const search = searchParams.get("search")?.trim();
        const slug = searchParams.get("slug")?.trim();

        let query = db
            .from("products")
            .select(`
                *,
                image_gallaries (*)
            `);

        // Product Details - Search by Slug
        if (slug) {
            query = query.eq("slug", slug);
        }

        // Product Type Filter
        if (type) {
            query = query.eq("product_type", type);
        }

        // Live Search - Only Product Title
        if (search) {
            query = query.ilike("title", `%${search}%`);
            query = query.limit(8);
        }

        // Fetch Single Product by Slug
        if (slug) {
            const { data: product, error } = await query.single();

            if (error) {
                if (error.code === "PGRST116") {
                    return NextResponse.json(
                        {
                            status: false,
                            message: "Product not found",
                            data: null,
                        },
                        { status: 404 }
                    );
                }

                throw error;
            }

            return NextResponse.json({
                status: true,
                message: "Data retrieved successfully",
                data: product,
            });
        }

        // Fetch All Products
        const { data: product, error } = await query;

        if (error) {
            throw error;
        }

        return NextResponse.json({
            status: true,
            message: "Data retrieved successfully",
            data: product,
        });

    } catch (error) {
        console.log("Product GET Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Data retrieval failed",
            },
            { status: 500 }
        );
    }
}

// ========================================
// POST - Admin Only: Create Product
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
        const slug = formData.get("slug") as string;
        const ratting = Number(formData.get("ratting"));
        const price = Number(formData.get("price"));
        const discount_price = Number(formData.get("discount_price"));
        const short_description = formData.get("short_description") as string;
        const main_image = formData.get("main_image") as File;
        const image_gallaries = formData.getAll("image_gallaries") as File[];
        const product_type = formData.get("product_type") as string;

        // Validate Images
        if (!main_image || main_image.size === 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Main image is required",
                },
                { status: 400 }
            );
        }

        if (
            image_gallaries.length !== 4 ||
            image_gallaries.some(
                (image) => !(image instanceof File) || image.size === 0
            )
        ) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Exactly 4 gallery images are required",
                },
                { status: 400 }
            );
        }

        // Upload Main Image
        const mainImgUpload = await uploadToCloudinary(main_image, {
            folder: "guzal-kids/products",
            overwrite: true,
        });

        // Upload 4 Gallery Images
        const galleryImgUploads = await Promise.all(
            image_gallaries.map((image) =>
                uploadToCloudinary(image, {
                    folder: "guzal-kids/products",
                    overwrite: true,
                })
            )
        );

        // Supabase Connection
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Insert Product
        const { data: product, error } = await db
            .from("products")
            .insert({
                title,
                slug,
                ratting,
                price,
                discount_price,
                product_type,
                short_description,
                main_image: mainImgUpload.url,
            })
            .select()
            .single();

        if (error) throw error;

        // Insert Gallery Images
        const galleryData = galleryImgUploads.map((image) => ({
            product_id: product.id,
            src: image.url,
            alt: product.slug,
        }));

        const { error: galleryError } = await db
            .from("image_gallaries")
            .insert(galleryData);

        if (galleryError) {
            // Remove Product if Gallery Insert Fails
            await db
                .from("products")
                .delete()
                .eq("id", product.id);

            throw galleryError;
        }

        return NextResponse.json({
            status: true,
            message: "Product added successfully",
            data: product,
        });

    } catch (error) {
        console.log("Product Create Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}

// ========================================
// DELETE - Admin Only: Delete Product
// ========================================
export async function DELETE(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const id = req.nextUrl.searchParams.get("id");

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Invalid product ID",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { error } = await db
            .from("products")
            .delete()
            .eq("id", Number(id));

        if (error) {
            throw error;
        }

        return NextResponse.json(
            {
                status: true,
                message: "Product deleted successfully",
            },
            { status: 200 }
        );

    } catch (error) {
        console.log("Product Delete Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Product deletion failed",
            },
            { status: 500 }
        );
    }
}

// ========================================
// PUT - Admin Only: Update Product
// ========================================
export async function PUT(req: NextRequest) {
    try {
        // Admin Authentication
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        // Product ID
        const id = req.nextUrl.searchParams.get("id");

        if (!id || isNaN(Number(id))) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid product ID",
                },
                { status: 400 }
            );
        }

        // Form Data
        const formData = await req.formData();

        const title = formData.get("title") as string;
        const slug = formData.get("slug") as string;
        const ratting = Number(formData.get("ratting"));
        const price = Number(formData.get("price"));
        const discount_price = Number(formData.get("discount_price"));
        const short_description = formData.get("short_description") as string;

        const main_image = formData.get("main_image");
        const image_gallaries = formData.getAll("image_gallaries");

        // Validate Required Fields
        if (
            !title ||
            !slug ||
            !short_description ||
            !main_image
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please provide all required fields",
                },
                { status: 400 }
            );
        }

        if (
            image_gallaries.length !== 2 ||
            image_gallaries.some((image) => !image)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Exactly 2 gallery images are required",
                },
                { status: 400 }
            );
        }

        // Supabase Client
        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        // Main Image Upload
        let mainImageUrl = "";

        if (main_image instanceof File) {
            const mainImgUpload = await uploadToCloudinary(main_image, {
                folder: "guzal-kids/products",
                overwrite: true,
            });

            mainImageUrl = mainImgUpload.url;
        } else {
            mainImageUrl = main_image.toString();
        }

        // Gallery Images Upload
        const galleryImgUploads = await Promise.all(
            image_gallaries.map(async (image) => {
                if (image instanceof File) {
                    return await uploadToCloudinary(image, {
                        folder: "guzal-kids/products",
                        overwrite: true,
                    });
                }

                return {
                    url: image.toString(),
                };
            })
        );

        // Update Product
        const { data: product, error: productError } = await db
            .from("products")
            .update({
                title,
                slug,
                ratting,
                price,
                discount_price,
                short_description,
                main_image: mainImageUrl,
            })
            .eq("id", Number(id))
            .select()
            .single();

        if (productError) throw productError;

        if (!product) {
            throw new Error("Product not found");
        }

        // Delete Previous Gallery Images
        const { error: deleteError } = await db
            .from("image_gallaries")
            .delete()
            .eq("product_id", Number(id));

        if (deleteError) throw deleteError;

        // Insert Updated Gallery Images
        const galleryData = galleryImgUploads.map((image) => ({
            product_id: product.id,
            src: image.url,
            alt: product.slug,
        }));

        const { error: galleryError } = await db
            .from("image_gallaries")
            .insert(galleryData);

        if (galleryError) throw galleryError;

        return NextResponse.json({
            success: true,
            message: "Product updated successfully",
        });

    } catch (error) {
        console.log("Product Update Error:", error);

        return NextResponse.json(
            {
                success: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong",
            },
            { status: 500 }
        );
    }
}
