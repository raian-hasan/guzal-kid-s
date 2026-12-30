
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { verifyAdmin } from "@/lib/verify-admin";


const orderStatuses = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
];

const paymentStatuses = [
    "unpaid",
    "paid",
    "refunded",
];

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const adminCheck = await verifyAdmin(req);

        if (!adminCheck.authorized) {
            return adminCheck.response;
        }

        const { id } = await params;
        const body = await req.json();

        const updateData: {
            order_status?: string;
            payment_status?: string;
        } = {};

        if (body.order_status !== undefined) {
            if (!orderStatuses.includes(body.order_status)) {
                return NextResponse.json(
                    {
                        status: false,
                        message: "Invalid order status",
                    },
                    { status: 400 }
                );
            }

            updateData.order_status = body.order_status;
        }

        if (body.payment_status !== undefined) {
            if (!paymentStatuses.includes(body.payment_status)) {
                return NextResponse.json(
                    {
                        status: false,
                        message: "Invalid payment status",
                    },
                    { status: 400 }
                );
            }

            updateData.payment_status = body.payment_status;
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json(
                {
                    status: false,
                    message: "No update data provided",
                },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore);

        const { data, error } = await db
            .from("orders")
            .update(updateData)
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Update Order Error:", error);

            return NextResponse.json(
                {
                    status: false,
                    message: "Failed to update order",
                },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                status: true,
                message: "Order updated successfully",
                order: data,
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Order PATCH Error:", error);

        return NextResponse.json(
            {
                status: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
