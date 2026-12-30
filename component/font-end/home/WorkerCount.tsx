
"use client";

import { useEffect, useState } from "react";

const targets = [10, 999, 96, 10];

export default function WorkerCount() {
    const [counts, setCounts] = useState([0, 0, 0, 0]);

    useEffect(() => {
        const steps = targets.map((target) => Math.ceil(target / 60));

        const interval = setInterval(() => {
            setCounts((prev) => {
                const updated = prev.map((count, index) =>
                    Math.min(count + steps[index], targets[index])
                );

                if (updated.every((count, index) => count === targets[index])) {
                    clearInterval(interval);
                }

                return updated;
            });
        }, 20);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="worker-count m-[15px] sm:m-[20px] md:m-[30px]">
            <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-2 overflow-hidden rounded-[50px] bg-[#FF4B5F] sm:rounded-[70px] md:flex md:justify-between md:rounded-[100px]">

                <div className="count px-[10px] py-[20px] text-center sm:px-[30px] sm:py-[15px] md:px-[40px] lg:px-[77px]">
                    <h2 className="font-exo text-[40px] font-bold text-white sm:text-[55px] md:text-[70px] lg:text-[84px]">
                        {counts[0]}k+
                    </h2>
                    <p className="block text-[14px] text-white sm:text-[16px] md:pl-5">
                        Creative Designer
                    </p>
                </div>

                <div className="count px-[10px] py-[20px] text-center sm:px-[30px] sm:py-[15px] md:px-[40px] lg:px-[77px]">
                    <h2 className="font-exo text-[40px] font-bold text-white sm:text-[55px] md:text-[70px] lg:text-[84px]">
                        {counts[1]}k+
                    </h2>
                    <p className="block text-[14px] text-white sm:text-[16px] md:pl-5">
                        Creative Designer
                    </p>
                </div>

                <div className="count px-[10px] py-[20px] text-center sm:px-[30px] sm:py-[15px] md:px-[40px] lg:px-[77px]">
                    <h2 className="font-exo text-[40px] font-bold text-white sm:text-[55px] md:text-[70px] lg:text-[84px]">
                        {counts[2]}k+
                    </h2>
                    <p className="block text-[14px] text-white sm:text-[16px] md:pl-5">
                        Creative Designer
                    </p>
                </div>

                <div className="count px-[10px] py-[20px] text-center sm:px-[30px] sm:py-[15px] md:px-[40px] lg:px-[77px]">
                    <h2 className="font-exo text-[40px] font-bold text-white sm:text-[55px] md:text-[70px] lg:text-[84px]">
                        {counts[3]}k+
                    </h2>
                    <p className="block text-[14px] text-white sm:text-[16px] md:pl-5">
                        Creative Designer
                    </p>
                </div>

            </div>
        </section>
    );
}
