import { z } from "zod";

export const giftCardSchema = z.object({
    title: z
        .string()
        .min(1, "Gift card title is required")
        .min(3, "Title must be at least 3 characters"),

    image: z
        .instanceof(File, { message: "Gift card image is required" })
        .refine(
            (file) => file.size <= 5 * 1024 * 1024,
            "Image size must be less than 5MB"
        )
        .refine(
            (file) =>
                ["image/jpeg", "image/png", "image/webp"].includes(file.type),
            "Only JPG, PNG and WEBP images are allowed"
        ),
});

export type GiftCardFormData = z.infer<typeof giftCardSchema>;