import { Button } from "@/components/ui/button";
import { Gift } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Gift className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              فری‌نت
            </span>
          </Link>
          <div className="flex gap-4">
            <Link href="/about">
              <Button variant="ghost">درباره فری‌نت</Button>
            </Link>
            <Link href="/business">
              <Button variant="ghost">مشتریان تجاری</Button>
            </Link>
            <Link href="/users">
              <Button variant="ghost">کاربران</Button>
            </Link>
            <Link href="/login">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                ورود به حساب کاربری
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
