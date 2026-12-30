
import { auth } from "@/lib/auth";

export async function verifyAdmin(request: Request) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (!session) {
        return {
            authorized: false,
            response: Response.json(
                { success: false, message: "Unauthorized. Please login." },
                { status: 401 }
            ),
        };
    }

    if (session.user.role !== "admin") {
        return {
            authorized: false,
            response: Response.json(
                { success: false, message: "Forbidden. Admin access required." },
                { status: 403 }
            ),
        };
    }

    return {
        authorized: true,
        session,
    };
}
