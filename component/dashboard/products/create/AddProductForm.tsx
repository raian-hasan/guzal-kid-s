
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    productSchema,
    ProductFormData,
} from "@/lib/validations/productSchema";

import {
    FaArrowLeft,
    FaCloudArrowUp,
    FaImage,
    FaStar,
    FaTag,
    FaXmark,
} from "react-icons/fa6";

import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function AddProductForm() {
    const [mainPreview, setMainPreview] = useState("");
    const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        control,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<
        z.input<typeof productSchema>,
        any,
        z.output<typeof productSchema>
    >({
        resolver: zodResolver(productSchema),
        defaultValues: {
            title: "",
            slug: "",
            ratting: 5,
            price: 0,
            discount_price: 0,
            product_type: "",
            short_description: "",
            image_gallaries: [],
        },
    });

    const mainImage = watch("main_image");
    const galleryImage = watch("image_gallaries");

    // Main Image Preview
    useEffect(() => {
        if (!mainImage) {
            setMainPreview("");
            return;
        }

        const preview = URL.createObjectURL(mainImage);
        setMainPreview(preview);

        return () => URL.revokeObjectURL(preview);
    }, [mainImage]);

    // Gallery Images Preview
    useEffect(() => {
        if (!galleryImage?.length) {
            setGalleryPreviews([]);
            return;
        }

        const previews = galleryImage.map((file) =>
            URL.createObjectURL(file)
        );

        setGalleryPreviews(previews);

        return () => {
            previews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [galleryImage]);

    // Submit Product
    const onSubmit = async (data: ProductFormData) => {
        try {
            const formData = new FormData();

            formData.append("title", data.title);
            formData.append("slug", data.slug);
            formData.append("ratting", String(data.ratting));
            formData.append("price", String(data.price));
            formData.append("discount_price", String(data.discount_price));
            formData.append("short_description", data.short_description);
            formData.append("main_image", data.main_image);
            formData.append("product_type", data.product_type);

            data.image_gallaries.forEach((image) => {
                formData.append("image_gallaries", image);
            });

            const res = await axios.post("/api/products", formData);

            reset();
            router.push("/admin");
            toast.success("Product added successfully");

            console.log("Response:", res.data);
        } catch (error) {
            console.log("Product Create Error:", error);
            toast.error("Failed to add product");
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[#F0D8D5] bg-white px-4 py-3 text-sm text-[#222] outline-none transition-all placeholder:text-gray-400 focus:border-[#FF4B5F] focus:ring-4 focus:ring-[#FF4B5F]/10";

    const labelClass =
        "mb-2 block text-sm font-semibold text-[#333]";

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium text-gray-400">
                        <Link
                            href="/admin/products"
                            className="transition-colors hover:text-[#FF4B5F]"
                        >
                            Products
                        </Link>

                        <span>/</span>

                        <span className="text-[#FF4B5F]">
                            Add Product
                        </span>
                    </div>

                    <h1 className="font-exo text-2xl font-bold text-[#222] sm:text-3xl">
                        Add New Product
                    </h1>

                    <p className="mt-1 text-sm text-gray-400">
                        Create a new product for your store.
                    </p>
                </div>

                <Link
                    href="/admin/products"
                    className="flex items-center gap-2 rounded-xl border border-[#F0D8D5] bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-[#FFF1EF] hover:text-[#FF4B5F]"
                >
                    <FaArrowLeft />
                    Back
                </Link>
            </div>

            {/* Basic Information */}
            <div className="rounded-2xl border border-[#F0D8D5] bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1EF] text-[#FF4B5F]">
                        <FaTag />
                    </div>

                    <div>
                        <h2 className="font-exo text-lg font-bold text-[#222]">
                            Basic Information
                        </h2>

                        <p className="text-xs text-gray-400">
                            Enter your product details
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                    {/* Title */}
                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Product Title <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            {...register("title")}
                            placeholder="Enter product title"
                            className={inputClass}
                        />

                        {errors.title && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Slug */}
                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Product Slug <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            {...register("slug")}
                            placeholder="example-product-name"
                            className={inputClass}
                        />

                        {errors.slug && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.slug.message}
                            </p>
                        )}
                    </div>

                    {/* Rating */}
                    <div>
                        <label className={labelClass}>
                            Rating <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <div className="relative">
                            <FaStar className="absolute top-1/2 left-4 -translate-y-1/2 text-[#FFB547]" />

                            <input
                                type="number"
                                step="0.1"
                                min="1"
                                max="5"
                                {...register("ratting")}
                                className={`${inputClass} pl-10`}
                                placeholder="5"
                            />
                        </div>

                        {errors.ratting && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.ratting.message}
                            </p>
                        )}
                    </div>

                    {/* Price */}
                    <div>
                        <label className={labelClass}>
                            Regular Price <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            type="number"
                            {...register("price")}
                            placeholder="Enter price"
                            className={inputClass}
                        />

                        {errors.price && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.price.message}
                            </p>
                        )}
                    </div>

                    {/* Discount Price */}
                    <div>
                        <label className={labelClass}>
                            Discount Price <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            type="number"
                            {...register("discount_price")}
                            placeholder="Enter discount price"
                            className={inputClass}
                        />

                        {errors.discount_price && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.discount_price.message}
                            </p>
                        )}
                    </div>

                    {/* Product Type */}
                    <div>
                        <label className={labelClass}>
                            Product Type <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <select
                            {...register("product_type")}
                            className={inputClass}
                            defaultValue=""
                        >
                            <option value="" disabled>
                                Select Product Type
                            </option>

                            <option value="regular">Regular Product</option>
                            <option value="trendy_kids">Trendy Kids</option>
                        </select>

                        {errors.product_type && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.product_type.message}
                            </p>
                        )}
                    </div>

                    {/* Short Description */}
                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Short Description <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <textarea
                            {...register("short_description")}
                            rows={4}
                            maxLength={200}
                            placeholder="Write a short description about this product..."
                            className={`${inputClass} resize-none`}
                        />

                        {errors.short_description && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.short_description.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Product Images */}
            <div className="rounded-2xl border border-[#F0D8D5] bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1EF] text-[#FF4B5F]">
                        <FaImage />
                    </div>

                    <div>
                        <h2 className="font-exo text-lg font-bold text-[#222]">
                            Product Images
                        </h2>

                        <p className="text-xs text-gray-400">
                            Upload your product images
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">

                    {/* Main Image */}
                    <div>
                        <label className={labelClass}>
                            Main Image <span className="text-[#FF4B5F]">*</span>
                        </label>

                        <Controller
                            control={control}
                            name="main_image"
                            render={({ field }) => (
                                <div>
                                    <label
                                        htmlFor="main_image"
                                        className="group flex min-h-[230px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#FFDBD7] bg-[#FFF9F8] transition hover:border-[#FF4B5F] hover:bg-[#FFF1EF]"
                                    >
                                        {mainPreview ? (
                                            <div className="relative h-[230px] w-full">
                                                <Image
                                                    src={mainPreview}
                                                    alt="Main product preview"
                                                    fill
                                                    unoptimized
                                                    className="object-contain p-3"
                                                />
                                            </div>
                                        ) : (
                                            <>
                                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFDBD7] text-2xl text-[#FF4B5F] transition group-hover:scale-110">
                                                    <FaCloudArrowUp />
                                                </div>

                                                <p className="text-sm font-semibold text-[#333]">
                                                    Click to upload main image
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    PNG, JPG or WEBP
                                                </p>
                                            </>
                                        )}
                                    </label>

                                    <input
                                        id="main_image"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        className="hidden"
                                        onChange={(e) => {
                                            field.onChange(e.target.files?.[0] || null);
                                        }}
                                    />

                                    {mainPreview && (
                                        <button
                                            type="button"
                                            onClick={() => field.onChange(null)}
                                            className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-500 hover:text-red-600"
                                        >
                                            <FaXmark />
                                            Remove Image
                                        </button>
                                    )}

                                    {errors.main_image && (
                                        <p className="mt-2 text-xs text-red-500">
                                            {errors.main_image.message}
                                        </p>
                                    )}
                                </div>
                            )}
                        />
                    </div>

                    {/* Gallery Images - Exactly 4 */}
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className="text-sm font-semibold text-[#333]">
                                Gallery Images <span className="text-[#FF4B5F]">*</span>
                            </label>

                            <span className="text-xs font-semibold text-[#FF4B5F]">
                                {galleryPreviews.length}/4 Selected
                            </span>
                        </div>

                        <Controller
                            control={control}
                            name="image_gallaries"
                            render={({ field }) => (
                                <div>
                                    <label
                                        htmlFor="image_gallaries"
                                        className="group flex min-h-[230px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#FFDBD7] bg-[#FFF9F8] p-4 transition hover:border-[#FF4B5F] hover:bg-[#FFF1EF]"
                                    >
                                        {galleryPreviews.length > 0 ? (
                                            <div className="grid w-full grid-cols-2 gap-3">
                                                {galleryPreviews.map((preview, index) => (
                                                    <div
                                                        key={preview}
                                                        className="relative h-[180px] overflow-hidden rounded-xl bg-white"
                                                    >
                                                        <Image
                                                            src={preview}
                                                            alt={`Gallery image ${index + 1}`}
                                                            fill
                                                            unoptimized
                                                            className="object-contain p-2"
                                                        />

                                                        <span className="absolute top-2 left-2 rounded-md bg-[#FF4B5F] px-2 py-1 text-[10px] font-semibold text-white">
                                                            Image {index + 1}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <>
                                                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFDBD7] text-2xl text-[#FF4B5F] transition group-hover:scale-110">
                                                    <FaCloudArrowUp />
                                                </div>

                                                <p className="text-sm font-semibold text-[#333]">
                                                    Upload 4 Gallery Images
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    Select exactly 4 images
                                                </p>
                                            </>
                                        )}
                                    </label>

                                    <input
                                        id="image_gallaries"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        multiple
                                        className="hidden"
                                        onChange={(e) => {
                                            const files = Array.from(
                                                e.target.files || []
                                            );

                                            if (files.length > 4) {
                                                toast.error("You can select maximum 4 gallery images");
                                            }

                                            field.onChange(files.slice(0, 4));

                                            // Allow selecting the same files again
                                            e.target.value = "";
                                        }}
                                    />

                                    {galleryPreviews.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => field.onChange([])}
                                            className="mt-3 flex items-center gap-2 text-xs font-semibold text-red-500 hover:text-red-600"
                                        >
                                            <FaXmark />
                                            Remove Images
                                        </button>
                                    )}

                                    {errors.image_gallaries && (
                                        <p className="mt-2 text-xs text-red-500">
                                            {errors.image_gallaries.message}
                                        </p>
                                    )}
                                </div>
                            )}
                        />
                    </div>
                </div>
            </div>

            {/* Submit */}
            <div className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-[#F0D8D5] bg-white p-5 shadow-sm">
                <button
                    onClick={() => reset()}
                    type="reset"
                    className="rounded-xl border border-[#F0D8D5] px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#FFF1EF]"
                >
                    Reset
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-xl bg-[#FF4B5F] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#FF4B5F]/20 transition hover:-translate-y-0.5 hover:bg-[#E83D50] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {isSubmitting ? "Processing, please wait" : "Add Product"}
                </button>
            </div>
        </form>
    );
}
