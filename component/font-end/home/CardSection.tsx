"use client";

import ProductItem from "@/component/shared/ProductItem";
import ProductSkeleton from "@/component/shared/ProductSkeleton";
import { IProduct } from "@/types/product_type";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";



export default function CardSection() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        const getProducts = async () => {
            try {
                const { data } = await axios.get("/api/products?type=regular");

                if (data.status) {
                    setProducts(data.data);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        getProducts();
    }, []);


    return (
        <section className="explore-trendy-kids py-[40px] sm:py-[50px] md:py-[60px]">
            <div className="title mx-auto w-[90%] max-w-[1410px]">
                <h4 className="text-center font-amatic text-[24px] font-bold text-[#FF4B5F] sm:text-[28px] md:text-[32px]">
                    Explore Trendy Kids
                </h4>

                <h2 className="mb-[15px] text-center font-exo text-[36px] font-bold sm:text-[48px] md:text-[62px]">
                    Product Best Selling
                </h2>

                <ul className="mb-[35px] flex list-none flex-wrap justify-center gap-y-2 p-0 sm:mb-[50px]">
                    <li className="px-[10px] text-[18px] font-semibold text-gray-500 transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px] sm:text-[22px] md:px-[25px] md:text-[26px]">
                        <Link className="no-underline" href="#">
                            All Category
                        </Link>
                    </li>

                    <li className="px-[10px] text-[18px] font-semibold text-gray-500 transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px] sm:text-[22px] md:px-[25px] md:text-[26px]">
                        <Link className="no-underline" href="#">
                            Baby
                        </Link>
                    </li>

                    <li className="px-[10px] text-[18px] font-semibold text-gray-500 transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px] sm:text-[22px] md:px-[25px] md:text-[26px]">
                        <Link className="no-underline" href="#">
                            Toys Kid
                        </Link>
                    </li>

                    <li className="px-[10px] text-[18px] font-semibold text-gray-500 transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px] sm:text-[22px] md:px-[25px] md:text-[26px]">
                        <Link className="no-underline" href="#">
                            Clothings
                        </Link>
                    </li>

                    <li className="px-[10px] text-[18px] font-semibold text-gray-500 transition-all duration-300 ease-in-out hover:text-[#FF4B5F] sm:px-[15px] sm:text-[22px] md:px-[25px] md:text-[26px]">
                        <Link className="no-underline" href="#">
                            Footwear
                        </Link>
                    </li>
                </ul>
            </div>

            <div className="container mx-auto grid w-[90%] max-w-[1410px] grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {/* Static Product Card */}
                {loading ? (
                    Array.from({ length: 8 }).map((_, index) => (
                        <ProductSkeleton key={index} />
                    ))
                ) : (
                    products.map((product) => (
                        <ProductItem key={product.id} product={product} />
                    ))
                )}

            </div>
        </section>
    );
}
