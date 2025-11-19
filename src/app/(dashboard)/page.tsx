// "use client";

// import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  // const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  // Prevent double rendering on initiount witdux Persis 
  // if (!mounted) {
  //   return null;
  // }
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-red-50 to-red-100">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <CTA />
      <Footer />
    </div>
    </>
  );
}
