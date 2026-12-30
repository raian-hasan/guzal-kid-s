/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import axios from "axios";

import "swiper/css";
import "swiper/css/pagination";

interface IGiftCard {
    id: number;
    title: string;
    image: string;
}

export default function GiftCard() {
    const [mounted, setMounted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loadedImages, setLoadedImages] = useState<number[]>([]);
    const [giftCard, setGiftCard] = useState<IGiftCard[]>([]);

    // Component Mounted
    useEffect(() => {
        setMounted(true);
    }, []);

    // Get Gift Cards
    useEffect(() => {
        const getGiftCards = async () => {
            try {
                const { data } = await axios.get("/api/gift-card");

                if (data.success) {
                    setGiftCard(data.data || []);
                } else {
                    setLoading(false);
                }
            } catch (error) {
                console.error("Failed to fetch gift cards:", error);
                setLoading(false);
            }
        };

        getGiftCards();
    }, []);

    // Image Loading
    useEffect(() => {
        if (giftCard.length === 0 && !loading) return;

        if (
            giftCard.length > 0 &&
            loadedImages.length === giftCard.length
        ) {
            setLoading(false);
        }
    }, [loadedImages, giftCard.length, loading]);

    // Handle Image Load
    const handleImageLoad = (index: number) => {
        setLoadedImages((prev) =>
            prev.includes(index) ? prev : [...prev, index]
        );
    };

    // Handle Image Error
    const handleImageError = (index: number) => {
        setLoadedImages((prev) =>
            prev.includes(index) ? prev : [...prev, index]
        );
    };

    return (
        <section className="my-[80px] bg-[#FFFBF6] sm:my-[100px] md:my-[130px]">
            <div className="title mx-auto mt-[30px] mb-[10px] w-[90%] max-w-[1410px]">
                <h4 className="text-center font-amatic text-[24px] font-bold text-[#FF4B5F] sm:text-[28px] md:text-[32px]">
                    KID GIFT CARDS
                </h4>

                <h2 className="mb-[35px] text-center font-exo text-[36px] font-bold sm:text-[48px] md:mb-[50px] md:text-[62px]">
                    Style Explore Categories
                </h2>
            </div>

            <div className="mx-auto w-[90%] max-w-[1410px]">

                {/* Loading Skeleton */}
                {!mounted || loading ? (
                    <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 sm:gap-[30px] md:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div className="item" key={item}>
                                <div className="aspect-square w-full animate-pulse rounded-4xl bg-gray-200" />

                                <div className="mt-[10px] flex flex-col items-center gap-2">
                                    <div className="h-[35px] w-[55%] animate-pulse rounded-lg bg-gray-200" />

                                    <div className="h-[18px] w-[25%] animate-pulse rounded-lg bg-gray-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : giftCard.length === 0 ? (
                    <p className="py-10 text-center text-gray-500">
                        No gift cards found.
                    </p>
                ) : (
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={giftCard.length > 3}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        pagination={{ clickable: true }}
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
                    >
                        {giftCard.map((card) => (
                            <SwiperSlide key={card.id}>
                                <div className="item">
                                    <Image
                                        src={card.image}
                                        alt={card.title}
                                        width={450}
                                        height={450}
                                        className="h-auto w-full rounded-4xl"
                                    />

                                    <h2 className="mt-[10px] text-center font-exo text-[28px] font-bold text-[#FF4B5F] sm:text-[32px] md:text-[36px]">
                                        {card.title}
                                    </h2>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}

                {/* Hidden Images for Loading Detection */}
                {mounted &&
                    giftCard.map((card, index) => (
                        <Image
                            key={card.id}
                            src={card.image}
                            alt={card.title}
                            width={450}
                            height={450}
                            priority
                            onLoad={() => handleImageLoad(index)}
                            onError={() => handleImageError(index)}
                            className="hidden"
                        />
                    ))}
            </div>
        </section>
    );
}