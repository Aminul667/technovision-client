import BestSelling from "@/components/Pages/Home/BestSelling";
import Categories from "@/components/Pages/Home/Categories";
import Hero from "@/components/Pages/Home/Hero";
import PromoBanners from "@/components/Pages/Home/PromoBanners";
import TopBrands from "@/components/Pages/Home/TopBrands";
import TrustStrip from "@/components/Pages/Home/TrustStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Categories />
      <PromoBanners />
      <BestSelling />
      <TopBrands />
    </>
  );
}
