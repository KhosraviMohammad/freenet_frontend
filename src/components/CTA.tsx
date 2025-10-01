import { Button } from "@/components/ui/button";
import { Gift } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          آماده‌اید شروع کنید؟
        </h2>
        <p className="text-xl text-white/90 mb-8">
          همین الان عضو فری‌نت شوید و اولین هدیه خود را دریافت کنید!
        </p>
        <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
          <Gift className="w-5 h-5 ml-2" />
          ورود به حساب کاربری
        </Button>
        <p className="text-white/80 mt-4 text-sm">نیازی به کارت اعتباری نیست</p>
      </div>
    </section>
  );
}
