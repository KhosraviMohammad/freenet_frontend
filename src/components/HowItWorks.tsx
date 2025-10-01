import { Play, Gift, Smartphone } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">چطور کار می‌کند؟</h2>
          <p className="text-xl text-gray-600">در سه قدم ساده به هدیه‌های خود برسید</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="absolute -top-4 -right-4 bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
              ۱
            </div>
            <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center">ثبت‌نام کنید</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              به راحتی و رایگان در فری‌نت ثبت‌نام کنید و پروفایل خود را بسازید
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="absolute -top-4 -right-4 bg-pink-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
              ۲
            </div>
            <div className="bg-pink-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Play className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center">تبلیغات ببینید</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              تبلیغات جذاب و کوتاه را تماشا کنید و برای هر تبلیغ امتیاز دریافت کنید
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="absolute -top-4 -right-4 bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold">
              ۳
            </div>
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <Gift className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-center">هدیه بگیرید</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              امتیازهای خود را به هدایای متنوع و ارزشمند تبدیل کنید
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
