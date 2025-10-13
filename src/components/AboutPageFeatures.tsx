// @collapse
import { Target, Zap, Shield, TrendingUp, Users, Gift } from "lucide-react";

export default function AboutPageFeatures() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800">چرا فری‌نت؟</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              در دنیایی که کاربران به راحتی از تبلیغات عبور می‌کنند، فری‌نت با ارائه پاداش ملموس و فوری، توجه کاربران را به خود جلب می‌کند. اینترنت رایگان نه‌تنها یک انگیزه قدرتمند برای مشارکت است، بلکه حس ارزشمندی و رضایت از برند را در مخاطب تقویت می‌کند.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              با این ساختار، فری‌نت به پلی بین ارزش‌افزوده برای کاربر و بازدهی تبلیغاتی برای برند تبدیل می‌شود.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">کاربران نهایی</h3>
                <p className="text-sm text-gray-600">در ازای تعامل، اینترنت رایگان می‌گیرند</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">برندها و کسب‌وکارها</h3>
                <p className="text-sm text-gray-600">از این تعامل برای تبلیغ هدفمند استفاده می‌کنند</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">ویژگی‌ها و مزیت‌های کلی فری‌نت</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">تبلیغات هدفمند و هوشمند</h3>
              <p className="text-gray-600">بر اساس دسته‌بندی دقیق کاربران لوتوس‌تل</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Gift className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">هدیه اینترنت رایگان</h3>
              <p className="text-gray-600">در ازای تعامل (تماشای تبلیغ، ثبت‌نام، خرید و...)</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">افزایش مشارکت کاربران</h3>
              <p className="text-gray-600">با ارائه پاداش فوری و وفاداری</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">بازدهی بالا برای برندها</h3>
              <p className="text-gray-600">در مقایسه با تبلیغات اشباع‌شده سنتی</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">حفظ حریم خصوصی</h3>
              <p className="text-gray-600">و امنیت اطلاعات کاربران</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-bold text-lg mb-3 text-gray-800">گزارش‌گیری و تحلیل</h3>
              <p className="text-gray-600">رفتار مخاطب برای بهینه‌سازی کمپین‌ها</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
