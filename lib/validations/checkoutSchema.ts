import z from "zod";

// Zod Schema
export const checkoutSchema = z.object({
    fullName: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z
        .string()
        .trim()
        .regex(/^01[3-9]\d{8}$/, "Enter a valid Bangladeshi phone number"),

    address: z.string().trim().min(5, "Please enter your full address"),
    city: z.string().trim().min(2, "Please enter your city or district"),
    postalCode: z.string().trim().min(3, "Enter a valid postal code"),

    deliveryArea: z.enum(["dhaka", "outside"], {
        message: "Please select a delivery area",
    }),

    orderNote: z.string().optional(),

    paymentMethod: z.enum(["cod", "bkash", "nagad"], {
        message: "Please select a payment method",
    }),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;