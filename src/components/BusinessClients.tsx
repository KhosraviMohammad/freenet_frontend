// @collapse
import { Building2, Target, TrendingUp, Users, Zap, Shield, BarChart3, Smartphone } from "lucide-react";

export default function BusinessClients() {
  return (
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
  );
}
