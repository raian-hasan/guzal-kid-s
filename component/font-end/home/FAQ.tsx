
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";
import axios from "axios";

interface IFAQ {
    id: number;
    question: string;
    answer: string;
    created_at: string;
}

export default function FAQ() {
    const [faqData, setFaqData] = useState<IFAQ[]>([]);
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
    const [loading, setLoading] = useState(true);

    // Fetch FAQ from database
    useEffect(() => {
        let ignore = false;

        const fetchFAQs = async () => {
            try {
                const response = await axios.get("/api/faq");

                if (!ignore && response.data.success) {
                    setFaqData(response.data.data || []);
                }
            } catch (error) {
                console.error("Fetch FAQ Error:", error);
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchFAQs();

        return () => {
            ignore = true;
        };
    }, []);

    // Toggle FAQ
    const handleToggle = (index: number) => {
        setActiveIndex((previous) =>
            previous === index ? null : index
        );
    };

    return (
        <section className="faq-section mx-[10px] rounded-[30px] bg-[#003B29] px-[15px] py-[60px] sm:mx-[20px] sm:rounded-[40px] sm:px-[30px] sm:py-[80px] md:mx-[30px] md:rounded-[50px] md:px-[50px] md:py-[100px] lg:px-[80px] xl:px-[120px]">

            <div className="container mx-auto flex w-full max-w-[1410px] flex-col gap-[50px] lg:flex-row lg:items-center lg:gap-[70px]">

                {/* FAQ Content */}
                <div className="faq w-full lg:w-[60%]">

                    <h4 className="font-amatic text-[26px] font-bold tracking-[2px] text-[#FF4B5F] sm:text-[30px] md:text-[34px]">
                        HAVE A QUESTION?
                    </h4>

                    <h2 className="mb-[35px] font-exo text-[34px] font-bold leading-tight text-white sm:mb-[45px] sm:text-[46px] md:text-[58px]">
                        Frequently asked questions
                    </h2>

                    {/* Loading State */}
                    {loading ? (
                        <div className="space-y-5">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-[65px] animate-pulse border-t border-white/20"
                                />
                            ))}
                        </div>
                    ) : faqData.length > 0 ? (

                        /* FAQ Items */
                        <div>
                            {faqData.map((item, index) => {
                                const isActive = activeIndex === index;

                                return (
                                    <div
                                        key={item.id}
                                        className="border-t border-white/20 last:border-b"
                                    >
                                        <button
                                            type="button"
                                            aria-expanded={isActive}
                                            aria-controls={`faq-answer-${item.id}`}
                                            onClick={() => handleToggle(index)}
                                            className="flex w-full items-center justify-between gap-[20px] py-[22px] text-left sm:py-[25px]"
                                        >
                                            <span className="font-exo text-[17px] font-semibold text-white sm:text-[19px] md:text-[21px]">
                                                {item.question}
                                            </span>

                                            <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#FF4B5F] text-white">
                                                {isActive ? (
                                                    <FaMinus className="text-[12px]" />
                                                ) : (
                                                    <FaPlus className="text-[12px]" />
                                                )}
                                            </span>
                                        </button>

                                        {/* Smooth Answer Animation */}
                                        <div
                                            id={`faq-answer-${item.id}`}
                                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${isActive
                                                    ? "grid-rows-[1fr] opacity-100"
                                                    : "grid-rows-[0fr] opacity-0"
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <p className="max-w-[700px] pb-[25px] pr-[35px] font-exo text-[15px] leading-[27px] text-white/70 sm:text-[16px] sm:leading-[29px]">
                                                    {item.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    ) : (
                        <p className="border-t border-white/20 py-6 font-exo text-[16px] text-white/70">
                            No FAQs available at the moment.
                        </p>
                    )}

                </div>

                {/* FAQ Image */}
                <div className="faq flex w-full items-center justify-center lg:w-[40%]">
                    <Image
                        src="/faq.png"
                        alt="Frequently asked questions"
                        width={500}
                        height={550}
                        className="w-full max-w-[350px] object-contain sm:max-w-[420px] lg:max-w-[500px]"
                    />
                </div>

            </div>
        </section>
    );
}
