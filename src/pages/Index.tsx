import HeaderNew from "@/components/layout/HeaderNew";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import NewArrivalsSupabase from "@/components/home/NewArrivalsSupabase";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import LegacyGear from "@/components/home/LegacyGear";
import PlaybookSection from "@/components/home/PlaybookSection";
import StoreInfo from "@/components/home/StoreInfo";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeaderNew />
      <main>
        <HeroSection />
        <NewArrivalsSupabase />
        <FeaturedCollections />
        <LegacyGear />
        <PlaybookSection />
        <StoreInfo />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
