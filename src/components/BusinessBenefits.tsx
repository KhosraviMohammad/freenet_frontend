// @collapse
import { Button } from "@/components/ui/button";
import { Target, TrendingUp, BarChart3, Zap, Users, Shield } from "lucide-react";
import Link from "next/link";

export default function BusinessBenefits() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">مزیت‌های فری‌نت برای کسب‌وکارها</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Target className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">تبلیغات هدفمند</h3>
                <p className="text-gray-600">فقط به مخاطبینی نمایش داده می‌شود که دقیقاً با بازار هدف برند هم‌خوانی دارند</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">بازدهی بالا</h3>
                <p className="text-gray-600">کمترین اتلاف، بیشترین بازدهی با تعامل واقعی کاربران</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <BarChart3 className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">تحلیل و گزارش‌گیری</h3>
                <p className="text-gray-600">داده‌های دقیق از رفتار مخاطب برای بهینه‌سازی کمپین‌ها</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Zap className="w-4 h-4 text-pink-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">تعامل واقعی</h3>
                <p className="text-gray-600">کاربران با علاقه، اعتماد و تمرکز بالا با محتوای شما تعامل می‌کنند</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Users className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">شبکه گسترده لوتوس‌تل</h3>
                <p className="text-gray-600">دسترسی به زیرساخت هوشمند و شبکه کاربران گسترده</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Shield className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">هزینه بهینه</h3>
                <p className="text-gray-600">پرداخت بر اساس تعامل واقعی، نه نمایش صرف</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
