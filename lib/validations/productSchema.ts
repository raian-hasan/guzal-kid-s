
import { z } from "zod";

export const productSchema = z.object({
    product_type: z
        .string()
        .min(1, "Please select a product type")
        .refine(
            (value) => ["regular", "trendy_kids"].includes(value),
            "Invalid product type"
        ),

    title: z.string().min(1, "Product title is required"),

    slug: z
        .string()
        .min(1, "Product slug is required")
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Slug can only contain lowercase letters, numbers and hyphens"
        ),

    ratting: z.coerce
        .number()
        .min(1, "Rating must be at least 1")
        .max(5, "Rating cannot exceed 5"),

    price: z.coerce
        .number()
        .positive("Price must be greater than 0"),

    discount_price: z.coerce
        .number()
        .min(0, "Discount price cannot be negative"),

    short_description: z
        .string()
        .min(1, "Short description is required")
        .max(200, "Maximum 200 characters allowed"),

    main_image: z.custom<File>(
        (file) => typeof File !== "undefined" && file instanceof File,
        "Main image is required"
    ),

    image_gallaries: z
        .array(
            z.custom<File>(
                (file) => typeof File !== "undefined" && file instanceof File,
                "Invalid gallery image"
            )
        )
        .length(4, "Exactly 4 gallery images are required"),
});

export type ProductFormData = z.infer<typeof productSchema>;
