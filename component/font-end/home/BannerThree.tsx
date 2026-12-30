
import Image from "next/image";
import Link from "next/link";
import { FaSquareArrowUpRight } from "react-icons/fa6";

export default function BannerThree() {
    return (
        <section className="banner-three mx-[15px] my-[30px] rounded-[40px] bg-[#FFEEF0] bg-[url('/banner3.png')] bg-auto bg-left-bottom bg-no-repeat py-[35px] sm:mx-[20px] sm:my-[40px] sm:rounded-[60px] sm:py-[45px] md:mx-[30px] md:my-[50px] md:rounded-[80px] md:py-[50px]">

            <div className="container mx-auto flex w-[90%] max-w-[1410px] justify-between">

                <div className="content">

                    <h2 className="pt-[20px] font-exo text-[38px] font-bold leading-[45px] sm:pt-[25px] sm:text-[50px] sm:leading-[58px] md:pt-[20%] md:text-[68px] md:leading-[75px] lg:pt-[30%] lg:text-[84px] lg:leading-[90px]">
                        Let Us{" "}
                        <Image
                            src="/banner3-thing.png"
                            alt="Decoration"
                            width={60}
                            height={60}
                            className="inline-block w-[35px] sm:w-[45px] md:w-[55px] lg:w-[60px]"
                        />
                        {" "}Make
                        <br />
                        Parenting Journey
                    </h2>

                    <p className="text-[13px] leading-[22px] sm:text-[15px] sm:leading-[25px] md:text-[16px] md:leading-[27px]">
                        Lorem ipsum dolor sit amet consectetur. Lectus pretium quis semper
                        aenean et scelerisque.
                        <br className="hidden sm:block" />
                        Orci leo mus nibh dignissim. Odio sed a magna in volutpat. Et nec
                        sagittis sed vestibulum.
                    </p>

                    <Link
                        href="/shop"
                        className="link mt-[25px] inline-flex items-center gap-[8px] rounded-[25px] bg-[#FF4B5F] px-[15px] py-[10px] text-white no-underline transition-all duration-300 ease-in-out hover:bg-black sm:mt-[35px] sm:px-[18px] sm:py-[11px] md:mt-[50px]"
                    >
                        <span>Shop Now</span>
                        <FaSquareArrowUpRight />
                    </Link>

                </div>

            </div>

        </section>
    );
}
