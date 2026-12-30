/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Review() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className="review py-[60px] sm:py-[80px] md:py-[100px]">
            <div className="container mx-auto flex w-[90%] max-w-[1410px] flex-col gap-[40px] sm:gap-[50px] md:flex-row md:gap-[60px] lg:gap-[80px]">

                {/* Review Image */}
                <div className="reviewer w-full md:w-1/2">
                    <Image
                        alt="review"
                        width={550}
                        height={550}
                        className="mx-auto w-full max-w-[550px]"
                        src="/review3.png"
                    />
                </div>

                {/* Review Content */}
                <div className="reviewer relative w-full md:mt-[50px] md:w-1/2 lg:mt-[95px]">

                    <h4 className="font-amatic text-[24px] font-bold text-[#FF4B5F] sm:text-[28px] md:text-[32px]">
                        KID GIFT CARDS
                    </h4>

                    <h2 className="mb-[30px] font-exo text-[38px] font-bold sm:text-[48px] md:mb-[50px] md:text-[62px]">
                        Our client stories
                    </h2>

                    {/* Review Slider */}
                    {mounted && (
                        <Swiper
                            modules={[Autoplay]}
                            slidesPerView={1}
                            spaceBetween={30}
                            loop={true}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            className="w-full"
                        >
                            {/* Slide 1 */}
                            <SwiperSlide>
                                <div className="relative">
                                    <div className="relative">
                                        <Image
                                            alt="review decoration"
                                            width={150}
                                            height={120}
                                            src="/review1.png"
                                            className="one w-full max-w-[60px] sm:max-w-[60px]"
                                        />


                                    </div>

                                    <h3 className="mt-[10px] mb-[25px] font-exo text-[18px] font-bold sm:mb-[40px] sm:text-[20px]">
                                        Alison -
                                    </h3>

                                    <p className="text-[16px] font-medium leading-[1.7] sm:text-[18px] md:text-[20px]">
                                        I absolutely love this shop! The baby clothes are not only adorable
                                        but also super soft and comfortable for my little one.
                                        The delivery was quick, and the packaging was beautiful.
                                    </p>
                                </div>
                            </SwiperSlide>

                            {/* Slide 2 */}
                            <SwiperSlide>
                                <div className="relative">
                                    <div className="relative">
                                        <Image
                                            alt="review decoration"
                                            width={150}
                                            height={120}
                                            src="/review1.png"
                                            className="one w-full max-w-[60px] sm:max-w-[60px]"
                                        />


                                    </div>

                                    <h3 className="mt-[10px] mb-[25px] font-exo text-[18px] font-bold sm:mb-[40px] sm:text-[20px]">
                                        Alison -
                                    </h3>

                                    <p className="text-[16px] font-medium leading-[1.7] sm:text-[18px] md:text-[20px]">
                                        I absolutely love this shop! The baby clothes are not only adorable
                                        but also super soft and comfortable for my little one.
                                        The delivery was quick, and the packaging was beautiful.
                                    </p>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    )}

                </div>
            </div>
        </section>
    );
}
