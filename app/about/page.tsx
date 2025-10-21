// @collapse
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutPageHero from "@/components/AboutPageHero";
import AboutPageFeatures from "@/components/AboutPageFeatures";
import AboutPageHowItWorks from "@/components/AboutPageHowItWorks";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navbar />
      <AboutPageHero />
      <AboutPageFeatures />
      <AboutPageHowItWorks />
      <Footer />
    </div>
  );
}


