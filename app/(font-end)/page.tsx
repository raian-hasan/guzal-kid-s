import AnotherBanner from "@/component/font-end/home/AnotherBanner";
import BannerThree from "@/component/font-end/home/BannerThree";
import Blog from "@/component/font-end/home/Blog";
import CardSection from "@/component/font-end/home/CardSection";
import ExploreTrendyKids from "@/component/font-end/home/ExploreTrendyKids";
import FAQ from "@/component/font-end/home/FAQ";
import GiftCard from "@/component/font-end/home/GiftCard";
import HeroSection from "@/component/font-end/home/HeroSection";
import Review from "@/component/font-end/home/Review";
import WorkerCount from "@/component/font-end/home/WorkerCount";
import Slider from "@/component/Slider";


export default function page() {
  return (
    <>
      <HeroSection />
      <Slider />
      <GiftCard />
      <AnotherBanner />
      <CardSection />
      <Review />
      <WorkerCount />
      <FAQ />
      <ExploreTrendyKids />
      <BannerThree />
      <Blog />
    </>
  )
}
