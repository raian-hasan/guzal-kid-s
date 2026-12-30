"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    FaArrowLeft,
    FaCloudUploadAlt,
    FaImage,
    FaPlus,
    FaTrash,
} from "react-icons/fa";

import {
    giftCardSchema,
    GiftCardFormData,
} from "@/lib/validations/giftCardSchema";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function AddGiftCard() {
    const [preview, setPreview] = useState<string | null>(null);
    const router = useRouter()

    const {
        register,
        handleSubmit,
        setValue,
        setError,
        clearErrors,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<GiftCardFormData>({
        resolver: zodResolver(giftCardSchema),
        defaultValues: {
            title: "",
        },
    });

    const imageRegister = register("image");

    // Image Upload
    const handleImageChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        setValue("image", file, {
            shouldValidate: true,
            shouldDirty: true,
        });

        clearErrors("image");

        setPreview(URL.createObjectURL(file));
    };

    // Remove Image
    const handleRemoveImage = () => {
        setPreview(null);

        setValue("image", undefined as unknown as File, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Submit Form
    const onSubmit = async (giftCardData: GiftCardFormData) => {
        try {
            const formData = new FormData();

            formData.append("title", giftCardData.title);
            formData.append("image", giftCardData.image);

            const { data } = await axios.post("/api/gift-card", formData);

            if (data.status) {
                toast.success(data.message);

                reset();
                setPreview(null);
                router.push('/admin/gift-card')
            } else {
                toast.error(data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error("Failed to add gift card!");
        }
    };

    return (
        <section className="w-full">

            {/* Page Header */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                        <Link
                            href="/admin/gift-card"
                            className="transition-colors hover:text-[#FF4B5F]"
                        >
                            Gift Cards
                        </Link>

                        <span>/</span>

                        <span className="text-gray-800">
                            Add Gift Card
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                        Add Gift Card
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Create a new gift card for your store.
                    </p>
                </div>

                <Link
                    href="/admin/gift-card"
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition-all hover:border-[#FF4B5F] hover:text-[#FF4B5F]"
                >
                    <FaArrowLeft />
                    Back to Gift Cards
                </Link>

            </div>

            {/* Form Section */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

                {/* Form Header */}
                <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0EE] text-[#FF4B5F]">
                            <FaPlus className="text-lg" />
                        </div>

                        <div>
                            <h2 className="font-bold text-gray-800">
                                Gift Card Information
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Enter your gift card details below.
                            </p>
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 p-5 sm:p-7"
                >

                    {/* Gift Card Title */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Gift Card Title
                            <span className="ml-1 text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            type="text"
                            placeholder="Enter gift card title"
                            {...register("title")}
                            className={`h-12 w-full rounded-lg border px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10 ${errors.title
                                ? "border-red-400"
                                : "border-gray-200"
                                }`}
                        />

                        {errors.title && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Gift Card Image */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Gift Card Image
                            <span className="ml-1 text-[#FF4B5F]">*</span>
                        </label>

                        <div
                            className={`relative flex min-h-[230px] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition-all ${errors.image
                                ? "border-red-400 bg-red-50/30"
                                : "border-gray-200 bg-gray-50 hover:border-[#FF4B5F]"
                                }`}
                        >
                            {preview ? (
                                <div className="relative w-full p-4">

                                    <div className="relative mx-auto h-[220px] w-full max-w-[350px] overflow-hidden rounded-xl bg-white">
                                        <Image
                                            src={preview}
                                            alt="Gift Card Preview"
                                            fill
                                            unoptimized
                                            className="object-contain"
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleRemoveImage}
                                        className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white shadow-md transition-all hover:bg-red-600"
                                    >
                                        <FaTrash className="text-sm" />
                                    </button>

                                    <p className="mt-3 text-center text-xs font-medium text-green-600">
                                        Image selected successfully
                                    </p>

                                </div>
                            ) : (
                                <label
                                    htmlFor="gift-card-image"
                                    className="flex w-full cursor-pointer flex-col items-center justify-center px-5 py-10"
                                >
                                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0EE] text-[#FF4B5F]">
                                        <FaCloudUploadAlt className="text-2xl" />
                                    </div>

                                    <h3 className="text-sm font-semibold text-gray-700">
                                        Click to upload image
                                    </h3>

                                    <p className="mt-2 text-xs text-gray-400">
                                        PNG, JPG or WEBP (Max 5MB)
                                    </p>

                                    <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#FF4B5F] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-black">
                                        <FaImage />
                                        Choose Image
                                    </span>

                                    <input
                                        id="gift-card-image"
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        className="hidden"
                                        {...register("image")}
                                        onChange={(e) => {
                                            handleImageChange(e);
                                        }}
                                    />
                                </label>
                            )}
                        </div>

                        {errors.image && (
                            <p className="mt-1.5 text-xs text-red-500">
                                {errors.image.message}
                            </p>
                        )}
                    </div>

                    {/* Form Buttons */}
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-6">

                        <button
                            type="button"
                            onClick={() => {
                                reset();
                                setPreview(null);
                            }}
                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition-all hover:bg-gray-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#FF4B5F] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <FaPlus />
                            {isSubmitting ? "Saving..." : "Add Gift Card"}
                        </button>

                    </div>

                </form>
            </div>
        </section>
    );
}