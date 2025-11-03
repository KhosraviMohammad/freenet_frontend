// @collapse
export default function Stats() {
  return (
    <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16">
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-bold text-red-600">۱۰۰,۰۰۰+</div>
        <div className="text-black mt-2">کاربر فعال</div>
      </div>
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-bold text-red-700">۵۰۰,۰۰۰+</div>
        <div className="text-black mt-2">هدیه ارسال شده</div>
      </div>
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-bold text-red-800">۱,۰۰۰+</div>
        <div className="text-black mt-2">برند معتبر</div>
      </div>
    </div>
  );
}
