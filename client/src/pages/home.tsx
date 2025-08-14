import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import FeaturesBanner from "@/components/features-banner";
import AndroidSection from "@/components/android-section";
import PCSection from "@/components/pc-section";
import IOSSection from "@/components/ios-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="bg-darker text-white font-inter">
      <Header />
      <HeroSection />
      <FeaturesBanner />
      <AndroidSection />
      <PCSection />
      <IOSSection />
      <Footer />
    </div>
  );
}
