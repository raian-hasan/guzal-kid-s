
import { verifyAdmin } from "@/lib/verify-admin";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";


// Checkout validation
const orderSchema = z.object({
    customer: z.object({
        fullName: z.string().min(2, "Name is required"),
        email: z.string().email("Invalid email address"),
        phone: z.string().min(11, "Invalid phone number"),
        address: z.string().min(5, "Address is required"),
        city: z.string().min(2, "City is required"),
        postalCode: z.string().optional(),
    }),

    deliveryArea: z.enum(["dhaka", "outside"]),

    paymentMethod: z.enum(["cod", "bkash", "nagad"]),

    orderNote: z.string().optional().nullable(),

    products: z.array(
        z.object({
            product_id: z.coerce.number().int().positive(),
            quantity: z.number().int().min(1),
        })
    ).min(1, "Your cart is empty"),
});






// Get All Orders - Admin Only
export async function GET(req: Request) {
    try {
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("orders")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Get Orders Error:", error);

            return NextResponse.json(
                {
                    status: false,
                    message: "Failed to fetch orders",
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                status: true,
                message: "Orders fetched successfully",
                orders: data,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Orders GET Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}








export async function POST(req: NextRequest) {
    const cookieStore = await cookies();
    const db = createClient(cookieStore);



    try {
        const body = await req.json();

        // Validate request data
        const validation = orderSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Invalid order information",
                    errors: validation.error.flatten(),
                },
                { status: 400 }
            );
        }

        const {
            customer,
            deliveryArea,
            paymentMethod,
            orderNote,
            products,
        } = validation.data;

        // Get unique product IDs
        const productIds = [
            ...new Set(products.map((item) => item.product_id)),
        ];

        // Fetch actual product information from database
        const { data: dbProducts, error: productError } =
            await db
                .from("products")
                .select("id, title, price, discount_price, main_image")
                .in("id", productIds);

        if (productError) {
            throw productError;
        }

        if (!dbProducts || dbProducts.length !== productIds.length) {
            return NextResponse.json(
                {
                    status: false,
                    message: "One or more products are unavailable",
                },
                { status: 404 }
            );
        }

        // Create product snapshots using trusted database prices
        const orderProducts = products.map((item) => {
            const product = dbProducts.find(
                (p) => Number(p.id) === item.product_id
            );

            if (!product) {
                throw new Error("Product not found");
            }

            const regularPrice = Number(product.price);
            const discountPrice = Number(product.discount_price);

            const finalPrice =
                discountPrice > 0 ? discountPrice : regularPrice;

            if (!Number.isFinite(finalPrice) || finalPrice < 0) {
                throw new Error("Invalid product price");
            }

            return {
                product_id: product.id,
                title: product.title,
                main_image: product.main_image,
                quantity: item.quantity,
                price: finalPrice,
                total_price: finalPrice * item.quantity,
            };
        });

        // Insert order into Supabase
        const { data: order, error: orderError } =
            await db
                .from("orders")
                .insert({
                    customer,
                    deliveryArea,
                    paymentMethod,
                    orderNote: orderNote?.trim() || null,
                    products: orderProducts,
                })
                .select()
                .single();

        if (orderError) {
            throw orderError;
        }

        return NextResponse.json(
            {
                status: true,
                message: "Order placed successfully",
                order,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Order API Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Failed to place order",
            },
            { status: 500 }
        );
    }
}
