// @collapse

import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import Link from "next/link";

export default function UserHowItWorks() {
  return (
    <>
      {/* How It Works for Users */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">چگونه اینترنت رایگان دریافت کنید؟</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="font-bold text-xl mb-4 text-gray-800">انتخاب تعامل</h3>
              <p className="text-gray-600">یکی از تعاملات موجود را انتخاب کنید (تماشای ویدیو، پر کردن فرم، ثبت‌نام و...)</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="font-bold text-xl mb-4 text-gray-800">انجام تعامل</h3>
              <p className="text-gray-600">تعامل مورد نظر را کامل کنید و منتظر تأیید بمانید</p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="font-bold text-xl mb-4 text-gray-800">دریافت اینترنت</h3>
              <p className="text-gray-600">در کمتر از یک دقیقه، اینترنت رایگان شما فعال می‌شود</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">آماده دریافت اینترنت رایگان هستید؟</h2>
          <p className="text-lg text-purple-100 mb-8">همین حالا شروع کنید و از مزایای فری‌نت بهره‌مند شوید</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6">
                <Zap className="w-5 h-5 ml-2" />
                شروع کنید
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600 text-lg px-8 py-6">
                بیشتر بدانید
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
