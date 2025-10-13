// @collapse
export default function ComparisonTable() {
  return (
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
  );
}
