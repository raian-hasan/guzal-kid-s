
/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaSquareArrowUpRight } from "react-icons/fa6";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

interface IBlog {
    id: number;
    title: string;
    description: string;
    image: string;
}

// Blog Skeleton
function BlogSkeleton() {
    return (
        <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-1 gap-[30px] sm:grid-cols-2 sm:gap-5 md:grid-cols-3">

            {Array.from({ length: 3 }).map((_, index) => (
                <div className="content" key={index}>

                    {/* Image Skeleton */}
                    <div className="aspect-[5/4] w-full animate-pulse rounded-[20px] bg-[#FFE8E5]" />

                    {/* Title Skeleton */}
                    <div className="mt-[20px] mb-[10px] space-y-3 md:mt-[30px]">
                        <div className="h-6 w-[90%] animate-pulse rounded-md bg-[#FFE8E5]" />
                        <div className="h-6 w-[65%] animate-pulse rounded-md bg-[#FFE8E5]" />
                    </div>

                    {/* Description Skeleton */}
                    <div className="mb-4 space-y-2 md:mb-5">
                        <div className="h-3 w-full animate-pulse rounded-md bg-[#FFE8E5]" />
                        <div className="h-3 w-full animate-pulse rounded-md bg-[#FFE8E5]" />
                        <div className="h-3 w-[75%] animate-pulse rounded-md bg-[#FFE8E5]" />
                    </div>

                    {/* Button Skeleton */}
                    <div className="h-[40px] w-[110px] animate-pulse rounded-[25px] bg-[#FFE8E5]" />

                </div>
            ))}

        </div>
    );
}

// Remove HTML Tags from Description
const getPlainText = (html: string) => {
    if (typeof document === "undefined") return "";

    const element = document.createElement("div");
    element.innerHTML = html;

    return element.textContent || element.innerText || "";
};

export default function BlogSlider() {
    const [mounted, setMounted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [blogs, setBlogs] = useState<IBlog[]>([]);
    const [loadedImages, setLoadedImages] = useState<number[]>([]);
    const [fetchCompleted, setFetchCompleted] = useState(false);

    // Component Mount
    useEffect(() => {
        setMounted(true);
    }, []);

    // Fetch Blogs from Database
    useEffect(() => {
        const getBlogs = async () => {
            try {
                const response = await fetch("/api/blogs");

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Failed to load blogs!"
                    );
                }

                setBlogs(result.data || []);

            } catch (error) {
                console.log("Blog Fetch Error:", error);
                setBlogs([]);
            } finally {
                setFetchCompleted(true);
            }
        };

        getBlogs();
    }, []);

    // Check All Images Loaded
    useEffect(() => {
        if (!fetchCompleted) return;

        if (blogs.length === 0) {
            setLoading(false);
            return;
        }

        if (loadedImages.length === blogs.length) {
            setLoading(false);
        }
    }, [loadedImages, blogs, fetchCompleted]);

    // Image Load Handler
    const handleImageLoad = (id: number) => {
        setLoadedImages((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };

    // Image Error Handler
    const handleImageError = (id: number) => {
        setLoadedImages((prev) =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };

    return (
        <section className="blog py-[40px] sm:py-[50px]">

            {/* Section Title */}
            <div className="title text-center">

                <h4 className="font-amatic text-[24px] font-bold text-[#FF4B5F] sm:text-[28px] md:text-[32px]">
                    KID GIFT CARDS
                </h4>

                <h2 className="mb-[30px] font-exo text-[36px] font-bold sm:text-[48px] md:mb-[40px] md:text-[62px]">
                    Latest Our Blog
                </h2>

            </div>

            {/* Blog Slider */}
            <div className="mx-auto w-[90%] max-w-[1410px]">

                {!mounted || loading ? (

                    <BlogSkeleton />

                ) : blogs.length > 0 ? (

                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={blogs.length > 3}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 30,
                            },
                        }}
                        className="blog-swiper"
                    >

                        {blogs.map((blog) => (

                            <SwiperSlide key={blog.id}>

                                <div className="content h-full">

                                    {/* Blog Image */}
                                    <div className="overflow-hidden rounded-[20px]">

                                        <Image
                                            src={blog.image}
                                            alt={blog.title}
                                            width={500}
                                            height={400}
                                            className="block aspect-[5/4] w-full rounded-[20px] object-cover transition-transform duration-500 hover:scale-105"
                                        />

                                    </div>

                                    {/* Blog Title */}
                                    <h3 className="mt-[20px] mb-[10px] font-exo text-[18px] font-semibold sm:text-[22px] md:mt-[30px] md:text-[26px]">

                                        {blog.title}

                                    </h3>

                                    {/* Blog Description */}
                                    <p className="mb-4 line-clamp-3 text-[13px] leading-[23px] text-[#636e72] sm:text-[14px] sm:leading-[25px] md:mb-5">
                                        {getPlainText(blog.description).slice(0, 180)}
                                        {getPlainText(blog.description).length > 180 && "..."}
                                    </p>

                                    {/* Read More */}
                                    <Link
                                        href="#"
                                        className="link inline-flex items-center gap-[8px] rounded-[25px] bg-[#FF4B5F] px-[14px] py-[9px] text-white no-underline transition-all duration-300 ease-in-out hover:bg-black sm:px-[18px] sm:py-[11px]"
                                    >
                                        <span>Read More</span>
                                        <FaSquareArrowUpRight />
                                    </Link>

                                </div>

                            </SwiperSlide>

                        ))}

                    </Swiper>

                ) : (

                    <div className="py-[50px] text-center">
                        <h3 className="font-exo text-[20px] font-semibold text-gray-700">
                            No Blogs Available
                        </h3>

                        <p className="mt-2 text-[14px] text-gray-500">
                            Check back later for our latest blogs.
                        </p>
                    </div>

                )}

                {/* Hidden Images for Loading Detection */}
                {mounted &&
                    blogs.map((blog) => (
                        <Image
                            key={blog.id}
                            src={blog.image}
                            alt={blog.title}
                            width={500}
                            height={400}
                            priority
                            onLoad={() => handleImageLoad(blog.id)}
                            onError={() => handleImageError(blog.id)}
                            className="hidden"
                        />
                    ))}

            </div>

        </section>
    );
}
