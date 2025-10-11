import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Building2, Target, TrendingUp, Users, Zap, Shield, BarChart3, Smartphone } from "lucide-react";
import Link from "next/link";

export default function BusinessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            مشتریان تجاری فری‌نت
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            کسب‌وکارها و برندهای تبلیغ‌دهنده که از بستر فری‌نت برای تبلیغ محصول و خدمت خود استفاده می‌کنند
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">جدول مقایسه فری‌نت با تبلیغات سنتی</h2>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-right font-bold">ویژگی</th>
                    <th className="px-6 py-4 text-right font-bold">تبلیغات سنتی</th>
                    <th className="px-6 py-4 text-right font-bold">فری‌نت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-800">هدفمندی تبلیغات</td>
                    <td className="px-6 py-4 text-gray-600">گسترده، بی‌هدف و عمومی</td>
                    <td className="px-6 py-4 text-green-600 font-semibold">تبلیغات فقط به کاربرانی نمایش داده می‌شود که درگیر تعامل با برند شده‌اند</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-800">داده‌ محوری</td>
                    <td className="px-6 py-4 text-gray-600">فاقد داده و تحلیل دقیق</td>
                    <td className="px-6 py-4 text-green-600 font-semibold">مبتنی بر رفتار کاربر، قابل تحلیل و بهینه‌سازی</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-800">هزینه تبلیغات</td>
                    <td className="px-6 py-4 text-gray-600">هزینه بالا بدون تضمین بازخورد</td>
                    <td className="px-6 py-4 text-green-600 font-semibold">هزینه پایین‌تر، چون بر اساس تعامل واقعی پرداخت می‌شود</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-800">بستر تبلیغاتی</td>
                    <td className="px-6 py-4 text-gray-600">آفلاین یا تک‌کاناله</td>
                    <td className="px-6 py-4 text-green-600 font-semibold">دیجیتال، آنلاین، داخل اپ یا وب با ترافیک رایگان</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Target Clients */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">مشتریان هدف فری‌نت</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">شرکت‌های ارائه‌دهنده خدمات دیجیتال</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• اپلیکیشن‌های جدید (فین‌تک، سرگرمی، آموزش)</li>
                <li>• پلتفرم‌های استریم (موسیقی، فیلم، سریال)</li>
                <li>• فروشگاه‌های اینترنتی</li>
                <li>• سرویس‌های عضویتی یا اشتراکی</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">کسب‌وکارهای نوپا و استارتاپ‌ها</h3>
              <p className="text-gray-600 text-sm">استارتاپ‌هایی که نیاز به معرفی و جذب کاربر دارند</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">شرکت‌های بزرگ</h3>
              <p className="text-gray-600 text-sm">در حال اجرای کمپین‌های برندینگ یا پروموشن</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">برندهای مصرفی (FMCG)</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• تولیدکنندگان مواد غذایی و نوشیدنی</li>
                <li>• محصولات آرایشی و بهداشتی</li>
                <li>• فروشگاه‌های زنجیره‌ای</li>
                <li>• برندهای پوشاک و لوازم‌خانگی</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">سازمان‌های دولتی و NGOها</h3>
              <p className="text-gray-600 text-sm">نهادهای عمومی و آموزشی برای اطلاع‌رسانی</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">بانک‌ها و فین‌تک‌ها</h3>
              <p className="text-gray-600 text-sm">شرکت‌های بیمه و خدمات مالی</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for Businesses */}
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
