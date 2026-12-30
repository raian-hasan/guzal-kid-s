
import Link from "next/link";
import { FaSquareArrowUpRight } from "react-icons/fa6";

export default function HeroSection() {
    return (
        <section
            className="banner relative bg-[#FFFBF6] bg-[url('/banner.jpg')] bg-cover bg-center bg-no-repeat py-[160px] sm:py-[200px] md:py-[240px] lg:py-[280px]"
        >
            <div className="container mx-auto w-[90%] max-w-[1410px]">

                <h1 className="floating-text mb-[20px] inline-block font-exo text-[48px] font-bold leading-[52px] sm:text-[60px] sm:leading-[65px] md:text-[80px] md:leading-[85px] lg:mb-[25px] lg:text-[100px] lg:leading-[100px]">
                    Welcome to <br />
                    Guzal Kid
                </h1>
                <p className="mb-[25px] text-[15px] font-medium sm:text-[16px] md:text-[18px] lg:mb-[30px]">
                    Lorem ipsum dolor sit amet consectetur. Egestas
                    <br className="hidden sm:block" />
                    ornare viverra sapien augue vel habitant cursus.
                </p>

                <div className="link inline-block rounded-[25px] bg-[#FF4B5F] px-[18px] py-[11px] text-white transition-all duration-300 ease-in-out hover:bg-black">

                    <Link href="/shop" className="flex items-center gap-2 no-underline">
                        <span className="text-[16px] font-semibold">
                            Shop Now
                        </span>

                        <FaSquareArrowUpRight />
                    </Link>

                </div>

            </div>
        </section>
    );
}
