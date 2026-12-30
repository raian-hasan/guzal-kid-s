
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";

import {
    FaArrowLeft,
    FaBold,
    FaItalic,
    FaStrikethrough,
    FaHeading,
    FaListUl,
    FaListOl,
    FaQuoteLeft,
    FaLink,
    FaUndo,
    FaRedo,
    FaPlus,
    FaSpinner,
    FaTimes,
    FaImage,
} from "react-icons/fa";

import { toast } from "react-toastify";

export default function AddBlogPage() {
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);

    // Rich Text Editor
    const editor = useEditor({
        immediatelyRender: false,

        extensions: [
            StarterKit,
            LinkExtension.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: "text-[#FF4B5F] underline",
                    target: "_blank",
                    rel: "noopener noreferrer",
                },
            }),
        ],

        content: "",

        editorProps: {
            attributes: {
                class: "min-h-[250px] px-4 py-3 text-[14px] leading-7 text-gray-700 outline-none sm:min-h-[300px]",
            },
        },
    });

    // Add Link
    const handleAddLink = () => {
        if (!editor) return;

        const previousUrl = editor.getAttributes("link").href;
        const url = window.prompt("Enter URL:", previousUrl || "");

        if (url === null) return;

        if (url.trim() === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor.chain().focus().extendMarkRange("link").setLink({
            href: url,
        }).run();
    };

    // Select Blog Image
    const handleImageChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Only JPG, PNG and WEBP images are allowed!");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB!");
            e.target.value = "";
            return;
        }

        setImage(file);
    };

    // Submit Blog
    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (!title.trim()) {
            toast.error("Please enter blog title!");
            return;
        }

        if (!image) {
            toast.error("Please select blog image!");
            return;
        }

        if (!editor || !editor.getText().trim()) {
            toast.error("Please write blog description!");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("title", title.trim());
            formData.append("description", editor.getHTML());
            formData.append("image", image);

            const response = await fetch("/api/blogs", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok || !result.status) {
                toast.error(result.message || "Failed to add blog!");
                return;
            }

            toast.success("Blog added successfully!");

            setTitle("");
            setImage(null);
            editor.commands.clearContent();

            const imageInput = document.getElementById(
                "blog-image"
            ) as HTMLInputElement | null;

            if (imageInput) {
                imageInput.value = "";
            }

            router.push("/admin/blog/index");
            router.refresh();

        } catch (error) {
            console.log("Add Blog Error:", error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    if (!editor) {
        return (
            <div className="flex min-h-[300px] items-center justify-center text-[#FF4B5F]">
                <FaSpinner className="animate-spin text-[25px]" />
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFF9F8] p-[15px] sm:p-[25px]">

            {/* Page Header */}
            <div className="mb-[25px] flex flex-wrap items-center justify-between gap-4">

                <div>
                    <Link
                        href="/admin/blogs"
                        className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium text-gray-500 transition hover:text-[#FF4B5F]"
                    >
                        <FaArrowLeft />
                        Back to Blog List
                    </Link>

                    <h1 className="font-exo text-[25px] font-bold text-gray-800 sm:text-[32px]">
                        Add Blog
                    </h1>

                    <p className="mt-1 text-[13px] text-gray-500 sm:text-[14px]">
                        Create a new blog post for your website.
                    </p>
                </div>

            </div>

            {/* Blog Form */}
            <div className="max-w-[1000px] rounded-[12px] border border-[#F0D8D5] bg-white p-[18px] shadow-sm sm:p-[25px]">

                <form onSubmit={handleSubmit}>

                    {/* Blog Title */}
                    <div className="mb-[25px]">

                        <label
                            htmlFor="blog-title"
                            className="mb-2 block text-[14px] font-semibold text-gray-700"
                        >
                            Blog Title
                            <span className="ml-1 text-[#FF4B5F]">*</span>
                        </label>

                        <input
                            id="blog-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter blog title..."
                            required
                            className="w-full rounded-[8px] border border-gray-200 bg-[#FFFCF5] px-4 py-[13px] text-[14px] text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#FF4B5F] focus:ring-2 focus:ring-[#FF4B5F]/10"
                        />

                    </div>

                    {/* Blog Image */}
                    <div className="mb-[25px]">

                        <label
                            htmlFor="blog-image"
                            className="mb-2 block text-[14px] font-semibold text-gray-700"
                        >
                            Blog Image
                            <span className="ml-1 text-[#FF4B5F]">*</span>
                        </label>

                        <label
                            htmlFor="blog-image"
                            className="flex min-h-[110px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[8px] border-2 border-dashed border-gray-200 bg-[#FFFCF5] px-4 py-5 text-center transition hover:border-[#FF4B5F] hover:bg-[#FFF9F8]"
                        >
                            <FaImage className="text-[25px] text-[#FF4B5F]" />

                            <span className="text-[13px] font-semibold text-gray-700">
                                {image ? image.name : "Choose Blog Image"}
                            </span>

                            <span className="text-[12px] text-gray-400">
                                JPG, PNG or WEBP (Maximum 5MB)
                            </span>
                        </label>

                        <input
                            id="blog-image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                            required
                            className="hidden"
                        />

                    </div>

                    {/* Blog Description */}
                    <div className="mb-[25px]">

                        <label className="mb-2 block text-[14px] font-semibold text-gray-700">
                            Blog Description
                            <span className="ml-1 text-[#FF4B5F]">*</span>
                        </label>

                        {/* Rich Text Editor */}
                        <div className="overflow-hidden rounded-[8px] border border-gray-200 focus-within:border-[#FF4B5F] focus-within:ring-2 focus-within:ring-[#FF4B5F]/10">

                            {/* Toolbar */}
                            <div className="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-[#FFF9F8] p-2">

                                {/* Bold */}
                                <button
                                    type="button"
                                    title="Bold"
                                    onClick={() =>
                                        editor.chain().focus().toggleBold().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("bold")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaBold />
                                </button>

                                {/* Italic */}
                                <button
                                    type="button"
                                    title="Italic"
                                    onClick={() =>
                                        editor.chain().focus().toggleItalic().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("italic")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaItalic />
                                </button>

                                {/* Strike */}
                                <button
                                    type="button"
                                    title="Strikethrough"
                                    onClick={() =>
                                        editor.chain().focus().toggleStrike().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("strike")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaStrikethrough />
                                </button>

                                <div className="mx-1 h-6 w-px bg-gray-200" />

                                {/* Heading 1 */}
                                <button
                                    type="button"
                                    title="Heading 1"
                                    onClick={() =>
                                        editor.chain().focus().toggleHeading({
                                            level: 1,
                                        }).run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("heading", { level: 1 })
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaHeading />
                                    <span className="text-[9px]">1</span>
                                </button>

                                {/* Heading 2 */}
                                <button
                                    type="button"
                                    title="Heading 2"
                                    onClick={() =>
                                        editor.chain().focus().toggleHeading({
                                            level: 2,
                                        }).run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("heading", { level: 2 })
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaHeading />
                                    <span className="text-[9px]">2</span>
                                </button>

                                <div className="mx-1 h-6 w-px bg-gray-200" />

                                {/* Bullet List */}
                                <button
                                    type="button"
                                    title="Bullet List"
                                    onClick={() =>
                                        editor.chain().focus().toggleBulletList().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("bulletList")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaListUl />
                                </button>

                                {/* Ordered List */}
                                <button
                                    type="button"
                                    title="Numbered List"
                                    onClick={() =>
                                        editor.chain().focus().toggleOrderedList().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("orderedList")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaListOl />
                                </button>

                                {/* Blockquote */}
                                <button
                                    type="button"
                                    title="Blockquote"
                                    onClick={() =>
                                        editor.chain().focus().toggleBlockquote().run()
                                    }
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("blockquote")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaQuoteLeft />
                                </button>

                                <div className="mx-1 h-6 w-px bg-gray-200" />

                                {/* Link */}
                                <button
                                    type="button"
                                    title="Add Link"
                                    onClick={handleAddLink}
                                    className={`flex h-[35px] w-[35px] items-center justify-center rounded-md transition hover:bg-[#FFDBD7] ${editor.isActive("link")
                                        ? "bg-[#FFDBD7] text-[#FF4B5F]"
                                        : "text-gray-600"
                                        }`}
                                >
                                    <FaLink />
                                </button>

                                {/* Undo */}
                                <button
                                    type="button"
                                    title="Undo"
                                    onClick={() =>
                                        editor.chain().focus().undo().run()
                                    }
                                    disabled={!editor.can().undo()}
                                    className="flex h-[35px] w-[35px] items-center justify-center rounded-md text-gray-600 transition hover:bg-[#FFDBD7] disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <FaUndo />
                                </button>

                                {/* Redo */}
                                <button
                                    type="button"
                                    title="Redo"
                                    onClick={() =>
                                        editor.chain().focus().redo().run()
                                    }
                                    disabled={!editor.can().redo()}
                                    className="flex h-[35px] w-[35px] items-center justify-center rounded-md text-gray-600 transition hover:bg-[#FFDBD7] disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    <FaRedo />
                                </button>

                            </div>

                            {/* Editor Content */}
                            <EditorContent editor={editor} />

                        </div>

                        <p className="mt-2 text-[12px] text-gray-400">
                            Use the toolbar to format your blog description.
                        </p>

                    </div>

                    {/* Form Buttons */}
                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-gray-100 pt-[20px]">

                        <Link
                            href="/admin/blogs"
                            className="inline-flex items-center gap-2 rounded-[8px] border border-gray-200 px-[18px] py-[11px] text-[13px] font-semibold text-gray-600 transition hover:bg-gray-100"
                        >
                            <FaTimes />
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex min-w-[130px] items-center justify-center gap-2 rounded-[8px] bg-[#FF4B5F] px-[20px] py-[11px] text-[13px] font-semibold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <FaSpinner className="animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <FaPlus />
                                    Add Blog
                                </>
                            )}
                        </button>

                    </div>

                </form>

            </div>

        </section>
    );
}
