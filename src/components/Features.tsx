// @collapse
import { Award, Zap, Users, Smartphone, Gift } from "lucide-react";

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">چرا فری‌نت؟</h2>
          <p className="text-xl text-gray-600">راهکار نوآورانه تبلیغاتی از لوتوس‌تل</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Award className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">اینترنت رایگان</h3>
            <p className="text-gray-600">دریافت اینترنت رایگان در ازای تعامل با تبلیغات</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Zap className="w-12 h-12 text-pink-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">پاداش فوری</h3>
            <p className="text-gray-600">در کمتر از یک دقیقه، اینترنت به‌صورت آنی فعال می‌شود</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Gift className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">تبلیغات هدفمند</h3>
            <p className="text-gray-600">بر اساس دسته‌بندی دقیق کاربران لوتوس‌تل</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Users className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">تعامل واقعی</h3>
            <p className="text-gray-600">کاربران با علاقه و تمرکز بالا با محتوا تعامل می‌کنند</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Smartphone className="w-12 h-12 text-pink-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">سازگار با همه دستگاه‌ها</h3>
            <p className="text-gray-600">بدون نیاز به اپلیکیشن خاص، قابل استفاده در همه گوشی‌ها</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Award className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">حفظ حریم خصوصی</h3>
            <p className="text-gray-600">رعایت کامل اصول حفاظت از داده‌های شخصی</p>
          </div>
        </div>
      </div>
    </section>
  );
}
