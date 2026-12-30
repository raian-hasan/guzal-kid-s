
export default function Slider() {
    return (
        <section className="slider max-w-full overflow-hidden bg-[#FFCA24] py-3 sm:py-4 md:py-5">
            <div className="animation overflow-hidden whitespace-nowrap">
                <div className="inline-flex w-max animate-slider hover:[animation-play-state:paused]">
                    <span className="inline-block text-[20px] font-bold [word-spacing:3px] sm:text-[26px] sm:[word-spacing:4px] md:text-[30px] lg:text-[36px] lg:[word-spacing:5px]">
                        ✮ Ready to find something special for your little one? ✮ Ready to find
                        something special for your little one? ✮ Ready to find something special
                        for your little one? ✮
                    </span>

                    <span
                        aria-hidden="true"
                        className="inline-block text-[20px] font-bold [word-spacing:3px] sm:text-[26px] sm:[word-spacing:4px] md:text-[30px] lg:text-[36px] lg:[word-spacing:5px]"
                    >
                        Ready to find something special for your little one? ✮ Ready to find
                        something special for your little one? ✮ Ready to find something special
                        for your little one? ✮
                    </span>
                </div>
            </div>
        </section>
    );
}
