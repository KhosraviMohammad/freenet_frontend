import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Gift, Clock, Repeat, User, Shield, Smartphone, Users, Brain, BarChart3, Zap } from "lucide-react";
import Link from "next/link";

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            کاربران فری‌نت
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            دریافت اینترنت رایگان در ازای تعامل ساده با تبلیغات و خدمات
          </p>
        </div>
      </section>

      {/* Target Users */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">مخاطبین هدف فری‌نت</h2>
          <p className="text-center text-lg text-gray-600 mb-8">چه کسانی بیشترین بهره را می‌برند؟</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">دانش‌آموزان و دانشجویان</h3>
              <p className="text-gray-600 text-sm">کاهش هزینه‌های اینترنت ماهیانه برای تحصیل</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">خانواده‌ها</h3>
              <p className="text-gray-600 text-sm">مناسب برای همه اعضای خانواده با محتوای فیلتر شده</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">جوانان و نوجوانان</h3>
              <p className="text-gray-600 text-sm">آشنایی با برندها و محصولات جدید</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">کارمندان دورکار</h3>
              <p className="text-gray-600 text-sm">کمک به کاهش هزینه‌های اینترنت کاری</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">کلیه کاربران اینترنت</h3>
              <p className="text-gray-600 text-sm">هر کسی که از اینترنت استفاده می‌کند</p>
            </div>
          </div>
        </div>
      </section>

      {/* User Benefits */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">ویژگی‌ها و مزیت‌های فری‌نت برای کاربران</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center mb-4">
                <Gift className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">دریافت اینترنت رایگان</h3>
              <p className="text-gray-600 text-sm">بدون خرید یا اشتراک، فقط با انجام تعامل ساده (تماشای ویدیو یا پر کردن فرم)</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-green-200 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">پاداش فوری و ملموس</h3>
              <p className="text-gray-600 text-sm">در کمتر از یک دقیقه، اینترنت به‌صورت آنی فعال می‌شود. بدون انتظار یا فرایند پیچیده</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-200 rounded-lg flex items-center justify-center mb-4">
                <Repeat className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">قابلیت استفاده مکرر</h3>
              <p className="text-gray-600 text-sm">هر زمان که بخواهید می‌توانید با تعامل جدید، اینترنت رایگان جدید بگیرید</p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-pink-200 rounded-lg flex items-center justify-center mb-4">
                <User className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">پیشنهادات شخصی‌سازی‌شده</h3>
              <p className="text-gray-600 text-sm">تبلیغات متناسب با سن، موقعیت مکانی، علایق و سبک زندگی شما</p>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-indigo-200 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">امنیت و حفظ حریم خصوصی</h3>
              <p className="text-gray-600 text-sm">رعایت کامل اصول حفاظت از داده‌های شخصی، بدون فروش اطلاعات کاربران</p>
            </div>
            
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-teal-200 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">سازگار با همه گوشی‌ها</h3>
              <p className="text-gray-600 text-sm">بدون نیاز به اپلیکیشن خاص، قابل استفاده در همه دستگاه‌ها</p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">مناسب برای خانواده</h3>
              <p className="text-gray-600 text-sm">محتوای فیلتر شده و سازگار با فرهنگ بومی ایران، مناسب برای فرزندان</p>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-red-200 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">بالا بردن آگاهی</h3>
              <p className="text-gray-600 text-sm">آشنایی با خدمات و محصولات جدید در حین دریافت اینترنت</p>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl p-6">
              <div className="w-12 h-12 bg-cyan-200 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">عدم مصرف از بسته اصلی</h3>
              <p className="text-gray-600 text-sm">اینترنت هدیه از بسته اصلی سیم‌کارت مصرف نمی‌کند و قابل پیگیری است</p>
            </div>
          </div>
        </div>
      </section>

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

      <Footer />
    </div>
  );
}
