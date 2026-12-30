
import { z } from "zod";

const galleryImageSchema = z.union([
    z.string().url("Invalid image URL"),
    z.custom<File>(
        (file) => typeof File !== "undefined" && file instanceof File,
        "Invalid gallery image"
    ),
]);

export const editProductSchema = z.object({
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

    main_image: z.union([
        z.string().url("Main image is required"),
        z.custom<File>(
            (file) => typeof File !== "undefined" && file instanceof File,
            "Main image is required"
        ),
    ]),

    image_gallaries: z
        .array(galleryImageSchema)
        .length(4, "Exactly 4 gallery images are required"),
});

export type EditProductFormData = z.infer<typeof editProductSchema>;
