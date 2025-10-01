import { Award, Zap, Users, Smartphone, Gift } from "lucide-react";

export default function Features() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">چرا فری‌نت؟</h2>
          <p className="text-xl text-gray-600">مزایای استفاده از پلتفرم ما</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Award className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">کاملا رایگان</h3>
            <p className="text-gray-600">هیچ هزینه‌ای برای ثبت‌نام و استفاده از سرویس نداریم</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Zap className="w-12 h-12 text-pink-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">سریع و آسان</h3>
            <p className="text-gray-600">تنها چند دقیقه در روز کافی است تا امتیاز کسب کنید</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Gift className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">هدایای متنوع</h3>
            <p className="text-gray-600">انتخاب گسترده از کارت‌های هدیه، محصولات و خدمات</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Users className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">جامعه بزرگ</h3>
            <p className="text-gray-600">بیش از صد هزار کاربر راضی در سراسر کشور</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Smartphone className="w-12 h-12 text-pink-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">در هر جا، هر زمان</h3>
            <p className="text-gray-600">با موبایل، تبلت یا کامپیوتر خود هدیه کسب کنید</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <Award className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-3">پاداش‌های ویژه</h3>
            <p className="text-gray-600">برنامه‌های وفاداری و پاداش‌های اختصاصی برای کاربران فعال</p>
          </div>
        </div>
      </div>
    </section>
  );
}
