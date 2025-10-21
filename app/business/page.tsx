// @collapse
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BusinessPageHero from "@/components/BusinessPageHero";
import ComparisonTable from "@/components/ComparisonTable";
import BusinessClients from "@/components/BusinessClients";
import BusinessBenefits from "@/components/BusinessBenefits";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navbar />
      <BusinessPageHero />
      <ComparisonTable />
      <BusinessClients />
      <BusinessBenefits />
      
      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">آماده شروع کمپین تبلیغاتی خود هستید؟</h2>
          <p className="text-lg text-gray-600 mb-8">با فری‌نت، تبلیغات خود را به سطح جدیدی ببرید</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6">
              شروع کمپین تبلیغاتی
            </Button>
            <Link href="/about">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                بیشتر بدانید
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


