// @collapse``
import { Button } from "@/components/ui/button";
import { Target, Zap, Shield, TrendingUp, Users, Gift } from "lucide-react";
import Link from "next/link";

export default function AboutPageHero() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
          درباره فری‌نت
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
          فری‌نت یک راهکار نوآورانه و انگیزشی از لوتوس‌تل است که به برندها امکان می‌دهد با اهدای اینترنت رایگان، تعامل واقعی و هدفمند با مخاطب خود ایجاد کنند.
        </p>
      </div>
    </section>
  );
}
