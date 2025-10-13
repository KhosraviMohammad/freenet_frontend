// @collapse
import { Gift, Clock, Repeat, User, Shield, Smartphone, Users, Brain, BarChart3 } from "lucide-react";

export default function UserBenefits() {
  return (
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
  );
}
