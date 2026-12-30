
import Image from "next/image";
import Link from "next/link";
import { CiCreditCard1 } from "react-icons/ci";
import { HiArrowPathRoundedSquare } from "react-icons/hi2";
import { LuUser } from "react-icons/lu";
import { PiTruckLight } from "react-icons/pi";
import { TbTruckDelivery } from "react-icons/tb";

export default function Footer() {
    return (
        <footer className="footer bg-[#124C4B] py-[40px] sm:py-[50px] lg:py-[60px]">

            {/* Services */}
            <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-2 gap-x-4 gap-y-7 lg:flex lg:justify-between">

                <div className="services flex">
                    <PiTruckLight className="mr-[8px] inline-flex shrink-0 items-center text-[32px] text-white sm:mr-[10px] sm:text-[40px]" />
                    <div className="content">
                        <h2 className="font-exo text-[16px] font-semibold text-white sm:text-[20px]">
                            Worldwide Shipping
                        </h2>
                        <p className="text-[11px] font-normal text-[#ffffffb3] sm:text-[13px]">
                            Enjoy free delivery on every order.
                        </p>
                    </div>
                </div>

                <div className="services flex">
                    <HiArrowPathRoundedSquare className="mr-[8px] inline-flex shrink-0 items-center text-[27px] text-white sm:mr-[10px] sm:text-[31px]" />
                    <div className="content">
                        <h2 className="font-exo text-[16px] font-semibold text-white sm:text-[20px]">
                            Money-Back Guarantee
                        </h2>
                        <p className="text-[11px] font-normal text-[#ffffffb3] sm:text-[13px]">
                            30-day money back guarantee.
                        </p>
                    </div>
                </div>

                <div className="services flex">
                    <CiCreditCard1 className="mr-[8px] inline-flex shrink-0 items-center text-[32px] text-white sm:mr-[10px] sm:text-[40px]" />
                    <div className="content">
                        <h2 className="font-exo text-[16px] font-semibold text-white sm:text-[20px]">
                            Secure Payments
                        </h2>
                        <p className="text-[11px] font-normal text-[#ffffffb3] sm:text-[13px]">
                            Secure checkout verified
                        </p>
                    </div>
                </div>

                <div className="services flex">
                    <LuUser className="mr-[8px] inline-flex shrink-0 items-center text-[31px] text-white sm:mr-[10px]" />
                    <div className="content">
                        <h2 className="font-exo text-[16px] font-semibold text-white sm:text-[20px]">
                            Online Customer Service
                        </h2>
                        <p className="text-[11px] font-normal text-[#ffffffb3] sm:text-[13px]">
                            Call our expert (084) 123 - 456 88
                        </p>
                    </div>
                </div>

            </div>

            {/* Line */}
            <div className="line-one mx-auto my-[35px] h-px w-[90%] bg-white opacity-30 sm:my-[45px] lg:my-[55px] lg:w-[1410px]" />

            {/* Footer Links */}
            <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-2 gap-x-8 gap-y-8 lg:flex lg:justify-between lg:gap-0">

                {/* Logo */}
                <div className="logo col-span-2 lg:col-span-1">
                    <Image
                        src="/logo2.png"
                        alt="Guzal Kids Logo"
                        width={180}
                        height={65}
                        className="mb-2 h-auto w-[150px] object-contain"
                    />
                    <p className="block text-[14px] text-[#ffffffb3] sm:text-[16px]">
                        Since 2018 we have been delivering.
                    </p>
                </div>

                {/* Customer */}
                <div className="links mr-5">
                    <h3 className="mb-[10px] font-exo text-[18px] font-semibold text-white">
                        Customer
                    </h3>

                    <nav>
                        <ul className="list-none space-y-[2px]">
                            {[
                                ["Help Center", "#"],
                                ["Track My Order", "#"],
                                ["Return Policy", "#"],
                            ].map(([name, href]) => (
                                <li key={name} className="text-[14px]">
                                    <Link
                                        href={href}
                                        className="mb-[2px] text-[14px] font-light text-[#ffffffb3] no-underline transition-all duration-300 ease-in-out hover:text-[#FF4B5F]"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* About Us */}
                <div className="links mr-5">
                    <h3 className="mb-[10px] font-exo text-[18px] font-semibold text-white">
                        About Us
                    </h3>

                    <nav>
                        <ul className="list-none space-y-[2px]">
                            {[
                                ["Company Info", "#"],
                                ["Press Releases", "#"],
                                ["Careers", "#"],
                                ["Reviews", "#"],
                                ["Investor Relations", "#"],
                            ].map(([name, href]) => (
                                <li key={name} className="text-[14px]">
                                    <Link
                                        href={href}
                                        className="mb-[2px] text-[14px] font-light text-[#ffffffb3] no-underline transition-all duration-300 ease-in-out hover:text-[#FF4B5F]"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Quick Links */}
                <div className="links mr-5">
                    <h3 className="mb-[10px] font-exo text-[18px] font-semibold text-white">
                        Quick Links
                    </h3>

                    <nav>
                        <ul className="list-none space-y-[2px]">
                            {[
                                ["Search", "#"],
                                ["Become a Reseller", "#"],
                                ["About Us", "#"],
                                ["Contact Us", "#"],
                                ["Terms of Service", "#"],
                            ].map(([name, href]) => (
                                <li key={name} className="text-[14px]">
                                    <Link
                                        href={href}
                                        className="mb-[2px] text-[14px] font-light text-[#ffffffb3] no-underline transition-all duration-300 ease-in-out hover:text-[#FF4B5F]"
                                    >
                                        {name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Contact */}
                <div className="links mr-5">
                    <h3 className="mb-[10px] font-exo text-[18px] font-semibold text-white">
                        Contact
                    </h3>

                    <nav>
                        <ul className="list-none space-y-[2px]">
                            <li className="text-[14px] text-[#ffffffb3]">
                                15051 E Alameda Pkwy,
                            </li>
                            <li className="text-[14px] text-[#ffffffb3]">
                                Aurora, CO 80012, USA
                            </li>
                            <li className="text-[14px]">
                                <Link
                                    href="#"
                                    className="text-[14px] font-light text-[#ffffffb3] no-underline transition-all duration-300 hover:text-[#FF4B5F]"
                                >
                                    0123 666 999
                                </Link>
                            </li>
                            <li className="text-[14px]">
                                <Link
                                    href="#"
                                    className="text-[14px] font-light text-[#ffffffb3] no-underline transition-all duration-300 hover:text-[#FF4B5F]"
                                >
                                    demo@demo.com
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

            </div>

            {/* Bottom Line */}
            <div className="line-two mx-auto my-[25px] h-px w-[90%] bg-white opacity-30 sm:my-[30px] lg:w-[1410px]" />

            {/* Copyright */}
            <div className="copy-right mx-auto w-[90%] lg:w-[1410px]">
                <p className="block text-center text-[14px] text-white sm:text-[16px]">
                    Copyright © 2026 Designed by Raian Hasan.
                </p>

                <nav>
                    <ul className="grid list-none grid-cols-2 justify-items-center sm:flex sm:flex-wrap sm:justify-center">
                        {[
                            ["Customer", "#"],
                            ["About Us", "#"],
                            ["Investor Relations", "#"],
                            ["Terms of Service", "#"],
                            ["Become a Reseller", "#"],
                            ["Company Info", "#"],
                            ["Contact Us", "#"],
                        ].map(([name, href]) => (
                            <li
                                key={name}
                                className="px-[10px] py-[8px] text-center text-[#ffffffb3] transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px]"
                            >
                                <Link href={href} className="inline-block no-underline">
                                    {name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

        </footer>
    );
}
