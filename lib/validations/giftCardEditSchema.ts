import { z } from "zod";

export const giftCardEditSchema = z.object({
    title: z.string().min(1, "Title is required"),

    image: z
        .union([z.instanceof(File), z.undefined()])
        .refine(
            (file) => !file || file.size <= 5 * 1024 * 1024,
            "Image must be less than 5MB"
        )
        .refine(
            (file) =>
                !file ||
                ["image/jpeg", "image/png", "image/webp"].includes(file.type),
            "Only JPG, PNG and WEBP images are allowed"
        ),
});

export type GiftCardEditFormData = z.infer<typeof giftCardEditSchema>;
