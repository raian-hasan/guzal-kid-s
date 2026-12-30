
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaBlog, FaSpinner } from "react-icons/fa";

interface IBlog {
    id: number;
    title: string;
    description: string;
    image: string;
}

export default function BlogPage() {
    const [blogs, setBlogs] = useState<IBlog[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch Blogs
    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await fetch("/api/blogs");
                const result = await response.json();

                if (result.status) {
                    setBlogs(result.data || []);
                }
            } catch (error) {
                console.error("Blog Fetch Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    // Remove HTML Tags
    const getPlainText = (html: string) => {
        if (typeof document === "undefined") return html;

        const div = document.createElement("div");
        div.innerHTML = html;

        return div.textContent || div.innerText || "";
    };

    // Description Excerpt
    const getExcerpt = (description: string) => {
        const text = getPlainText(description);

        return text.length > 150
            ? text.slice(0, 150) + "..."
            : text;
    };

    return (
        <section className="min-h-screen bg-[#FFF9F8]">

            {/* Blog Header */}
            <section className="relative overflow-hidden bg-[#FFF0ED] px-4 pb-[65px] pt-[145px] text-center sm:pb-[85px] sm:pt-[160px]">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -left-12 top-32 h-32 w-32 rounded-full bg-[#FFDBD7]/50 blur-2xl sm:h-48 sm:w-48" />

                <div className="pointer-events-none absolute -right-12 bottom-0 h-40 w-40 rounded-full bg-white/70 blur-2xl sm:h-56 sm:w-56" />

                {/* Header Content */}
                <div className="relative z-10 mx-auto max-w-[800px]">

                    <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-[11px] font-bold tracking-[3px] text-[#FF4B5F] shadow-sm sm:mb-5">
                        GUZAL KIDS BLOG
                    </span>

                    <h1 className="font-exo text-[30px] font-bold leading-tight text-gray-800 sm:text-[42px] md:text-[48px]">
                        Stories, Tips & Little Adventures
                    </h1>

                    <p className="mx-auto mt-4 max-w-[600px] text-[13px] leading-7 text-gray-600 sm:text-[15px]">
                        Discover helpful tips, lovely stories and inspiration
                        for your little ones. Explore our latest articles!
                    </p>

                    {/* Decorative Line */}
                    <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#FF4B5F]" />

                </div>

            </section>

            {/* Blog Section */}
            <section className="mx-auto max-w-[1200px] px-3 py-[45px] sm:px-6 sm:py-[65px] lg:px-8">

                {/* Section Heading */}
                <div className="mb-7 flex items-center justify-between gap-3 sm:mb-10">

                    <div>
                        <span className="text-[10px] font-bold tracking-[2px] text-[#FF4B5F] sm:text-[12px]">
                            EXPLORE OUR ARTICLES
                        </span>

                        <h2 className="mt-1 font-exo text-[23px] font-bold text-gray-800 sm:text-[30px]">
                            Latest Blogs
                        </h2>
                    </div>

                    <span className="rounded-full bg-[#FFDBD7] px-3 py-2 text-[11px] font-semibold text-[#FF4B5F] sm:px-4 sm:text-[13px]">
                        {blogs.length} Articles
                    </span>

                </div>

                {/* Loading */}
                {loading ? (

                    <div className="flex min-h-[250px] items-center justify-center gap-3 text-[#FF4B5F]">
                        <FaSpinner className="animate-spin text-[22px]" />

                        <span className="text-[14px] font-medium">
                            Loading blogs...
                        </span>
                    </div>

                ) : blogs.length > 0 ? (

                    /* Blog Grid */
                    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8">

                        {blogs.map((blog) => (
                            <article
                                key={blog.id}
                                className="group overflow-hidden rounded-[10px] border border-[#F0D8D5] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[14px]"
                            >

                                {/* Blog Image */}
                                <Link
                                    href={`/blog/${blog.id}`}
                                    className="relative block aspect-[4/3] overflow-hidden bg-[#FFF0ED]"
                                >

                                    {blog.image ? (
                                        <Image
                                            src={blog.image}
                                            alt={blog.title}
                                            fill
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 550px"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-[35px] text-[#FF4B5F]">
                                            <FaBlog />
                                        </div>
                                    )}

                                </Link>

                                {/* Blog Content */}
                                <div className="p-3 sm:p-5">

                                    {/* Blog Title */}
                                    <Link href={`/blog/${blog.id}`}>
                                        <h3 className="line-clamp-2 font-exo text-[14px] font-bold leading-5 text-gray-800 transition-colors duration-300 group-hover:text-[#FF4B5F] sm:text-[19px] sm:leading-7">
                                            {blog.title}
                                        </h3>
                                    </Link>

                                    {/* Blog Description */}
                                    <p className="mt-2 line-clamp-3 text-[11px] leading-[19px] text-gray-500 sm:mt-3 sm:text-[13px] sm:leading-6">
                                        {getExcerpt(blog.description)}
                                    </p>

                                    {/* Read More */}
                                    <Link
                                        href={`/blog/${blog.id}`}
                                        className="mt-3 inline-flex items-center gap-2 text-[11px] font-bold text-[#FF4B5F] transition-all duration-300 hover:gap-3 sm:mt-5 sm:text-[13px]"
                                    >
                                        Read More
                                        <FaArrowRight className="text-[10px]" />
                                    </Link>

                                </div>

                            </article>
                        ))}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[12px] border border-[#F0D8D5] bg-white px-5 text-center">

                        <div className="mb-4 flex h-[65px] w-[65px] items-center justify-center rounded-full bg-[#FFDBD7] text-[25px] text-[#FF4B5F]">
                            <FaBlog />
                        </div>

                        <h3 className="font-exo text-[20px] font-bold text-gray-800">
                            No Blogs Available
                        </h3>

                        <p className="mt-2 text-[13px] text-gray-500">
                            Our latest stories will be available here soon.
                        </p>

                    </div>

                )}

            </section>

        </section>
    );
}
