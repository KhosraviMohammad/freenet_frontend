// @collapse
import { Button } from "@/components/ui/button";
import { Gift, Zap } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          آماده دریافت اینترنت رایگان هستید؟
        </h2>
        <p className="text-xl text-white/90 mb-8">
          همین الان عضو فری‌نت شوید و اولین اینترنت رایگان خود را دریافت کنید!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
              <Zap className="w-5 h-5 ml-2" />
              شروع کنید
            </Button>
          </Link>
          <Link href="/users">
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-purple-600 text-lg px-8 py-6">
              مزایای کاربران
            </Button>
          </Link>
        </div>
        <p className="text-white/80 mt-4 text-sm">کاملاً رایگان - بدون نیاز به کارت اعتباری</p>
      </div>
    </section>
  );
}
