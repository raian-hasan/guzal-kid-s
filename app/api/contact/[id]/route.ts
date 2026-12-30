
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

import { cookies } from "next/headers";
import { verifyAdmin } from "@/lib/verify-admin";

const allowedStatus = ["new", "read", "replied", "closed"];

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { authorized, response } = await verifyAdmin(req);

        if (!authorized) return response;

        const { id } = await params;
        const { status } = await req.json();

        if (!allowedStatus.includes(status)) {
            return NextResponse.json(
                { success: false, message: "Invalid status." },
                { status: 400 }
            );
        }

        const cookieStore = await cookies();
        const db = createClient(cookieStore)

        const { data, error } = await db
            .from("contact")
            .update({ status })
            .eq("id", id)
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                { success: false, message: error.message },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Message status updated successfully!",
            data,
        });

    } catch (error) {
        console.error("Contact Status Update Error:", error);

        return NextResponse.json(
            { success: false, message: "Something went wrong." },
            { status: 500 }
        );
    }
}
