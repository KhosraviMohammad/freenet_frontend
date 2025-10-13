// @collapse
import { Users, Smartphone } from "lucide-react";

export default function TargetUsers() {
  return (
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
              <Users className="w-8 h-8 text-orange-600" />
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
  );
}
