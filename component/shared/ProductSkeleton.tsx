const ProductSkeleton = () => {
    return (
        <div className="product mb-[15px] overflow-hidden rounded-[12px] bg-white shadow-[0_5px_20px_#ea8685] sm:mb-[25px] sm:rounded-[15px]">

            {/* Image Skeleton */}
            <div className="aspect-square w-full animate-pulse bg-white" />

            <div className="p-title m-[6px] rounded-[10px] bg-[#FFF6E8] sm:m-[12px] sm:rounded-[15px]">

                {/* Title Skeleton */}
                <div className="px-[10px] pt-[9px] pb-[5px] sm:min-h-[75px] sm:px-[15px] sm:pt-[15px] sm:pb-[5px]">
                    <div className="h-[13px] w-[85%] animate-pulse rounded-full bg-[#FFD9D5] sm:h-[19px]" />

                    <div className="mt-[7px] h-[13px] w-[55%] animate-pulse rounded-full bg-[#FFD9D5] sm:mt-[9px] sm:h-[19px]" />
                </div>

                {/* Price & Cart Skeleton */}
                <div className="flex items-center justify-between gap-[4px] px-[10px] pb-[9px] sm:px-[15px] sm:pb-[15px]">

                    <div className="flex items-center gap-[4px] sm:gap-[8px]">
                        <div className="h-[16px] w-[48px] animate-pulse rounded-full bg-[#FFCECA] sm:h-[24px] sm:w-[70px]" />

                        <div className="h-[12px] w-[35px] animate-pulse rounded-full bg-[#FFE0DD] sm:h-[15px] sm:w-[50px]" />
                    </div>

                    <div className="h-[29px] w-[29px] shrink-0 animate-pulse rounded-[8px] bg-[#FFCECA] sm:h-[38px] sm:w-[38px]" />

                </div>

            </div>

        </div>
    );
};

export default ProductSkeleton;