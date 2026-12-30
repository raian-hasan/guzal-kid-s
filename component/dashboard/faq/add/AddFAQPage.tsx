
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import {
    FaArrowLeft,
    FaCircleQuestion,
    FaFloppyDisk,
    FaRegFileLines,
} from "react-icons/fa6";

const faqSchema = z.object({
    question: z
        .string()
        .trim()
        .min(5, "Question must be at least 5 characters")
        .max(300, "Question cannot exceed 300 characters"),

    answer: z
        .string()
        .trim()
        .min(10, "Answer must be at least 10 characters")
        .max(5000, "Answer cannot exceed 5000 characters"),
});

type FAQFormValues = z.infer<typeof faqSchema>;

export default function AddFAQPage() {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<FAQFormValues>({
        resolver: zodResolver(faqSchema),
        defaultValues: {
            question: "",
            answer: "",
        },
    });

    const onSubmit = async (data: FAQFormValues) => {
        try {
            const response = await axios.post("/api/faq", data);

            if (response.data.success) {
                toast.success("FAQ added successfully!");

                reset();
                router.push("/admin/faq");
                router.refresh();
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                toast.error(
                    error.response?.data?.message || "Failed to create FAQ"
                );
            } else {
                toast.error("Something went wrong!");
            }
        }
    };

    return (
        <section className="min-h-screen bg-[#FFF9F7] px-4 py-8 sm:px-6 lg:px-8">

            {/* Header */}
            <div className="mx-auto max-w-4xl">

                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                            Add New FAQ
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Create a frequently asked question for your website.
                        </p>
                    </div>

                    <Link
                        href="/admin/faq"
                        className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#FFDBD7] bg-white px-4 py-2.5 text-sm font-semibold text-[#FF4B5F] transition hover:bg-[#FFDBD7]"
                    >
                        <FaArrowLeft />
                        Back to FAQ
                    </Link>

                </div>

                {/* Form Card */}
                <div className="rounded-2xl border border-[#FFE5E1] bg-white p-5 shadow-sm sm:p-8">

                    <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFDBD7] text-xl text-[#FF4B5F]">
                            <FaCircleQuestion />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-gray-800">
                                FAQ Information
                            </h2>

                            <p className="text-sm text-gray-500">
                                Enter your question and its answer.
                            </p>
                        </div>

                    </div>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                    >

                        {/* Question */}
                        <div>
                            <label
                                htmlFor="question"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Question <span className="text-[#FF4B5F]">*</span>
                            </label>

                            <div className="relative">
                                <FaCircleQuestion className="absolute left-4 top-4 text-gray-400" />

                                <input
                                    id="question"
                                    type="text"
                                    placeholder="Enter your FAQ question"
                                    {...register("question")}
                                    className={`w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10 ${errors.question
                                            ? "border-red-400"
                                            : "border-gray-200"
                                        }`}
                                />
                            </div>

                            {errors.question && (
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.question.message}
                                </p>
                            )}
                        </div>

                        {/* Answer */}
                        <div>
                            <label
                                htmlFor="answer"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                Answer <span className="text-[#FF4B5F]">*</span>
                            </label>

                            <div className="relative">
                                <FaRegFileLines className="absolute left-4 top-4 text-gray-400" />

                                <textarea
                                    id="answer"
                                    rows={7}
                                    placeholder="Write the answer here..."
                                    {...register("answer")}
                                    className={`w-full resize-y rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10 ${errors.answer
                                            ? "border-red-400"
                                            : "border-gray-200"
                                        }`}
                                />
                            </div>

                            {errors.answer && (
                                <p className="mt-1.5 text-xs text-red-500">
                                    {errors.answer.message}
                                </p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                            <Link
                                href="/admin/faq"
                                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF4B5F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e83d50] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <FaFloppyDisk />

                                {isSubmitting ? "Saving..." : "Save FAQ"}
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
}
