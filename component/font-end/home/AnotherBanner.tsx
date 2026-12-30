
import Link from "next/link";
import { FaSquareArrowUpRight } from "react-icons/fa6";

export default function AnotherBanner() {
    return (
        <section className="bg-[#FFFBF6] py-[40px] sm:py-[50px] md:py-[60px]">
            <div className="container mx-auto w-[90%] max-w-[1410px] bg-[url('/banner2.png')] bg-cover bg-center bg-no-repeat py-[70px] text-center sm:py-[85px] md:py-[106px]">
                <h2 className="pb-[15px] font-exo text-[40px] font-bold leading-[45px] sm:text-[55px] sm:leading-[60px] md:text-[70px] md:leading-[75px] lg:text-[84px] lg:leading-[90px]">
                    Special Deals <br />
                    for Special img Enjoy <br />
                    Little Ones
                </h2>

                <div className="link inline-block rounded-[25px] bg-[#FF4B5F] px-[18px] py-[11px] text-white transition-all duration-300 ease-in-out hover:bg-black">
                    <Link
                        href="/shop"
                        className="flex items-center gap-2 no-underline"
                    >
                        <span>Shop The Sale</span>
                        <FaSquareArrowUpRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}
