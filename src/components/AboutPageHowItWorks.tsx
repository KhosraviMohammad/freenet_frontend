// @collapse
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPageHowItWorks() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* How It Works */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">چگونه کار می‌کند؟</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">1</span>
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">تعامل کاربر</h3>
              <p className="text-gray-600">کاربر با تبلیغات یا خدمات تعامل می‌کند (تماشای ویدیو، ثبت‌نام، خرید و...)</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-600">2</span>
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">هدیه اینترنت</h3>
              <p className="text-gray-600">در کمتر از یک دقیقه، اینترنت رایگان به‌صورت آنی فعال می‌شود</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">بازدهی برند</h3>
              <p className="text-gray-600">برند از تعامل هدفمند و پربازده با مخاطب بهره‌مند می‌شود</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">آماده شروع هستید؟</h2>
          <p className="text-lg text-gray-600 mb-8">همین حالا به خانواده فری‌نت بپیوندید</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6">
                شروع کنید
              </Button>
            </Link>
            <Link href="/business">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                برای کسب‌وکارها
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
