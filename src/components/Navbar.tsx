"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-3 cursor-pointer">
            <Image src="/globe.svg" alt="FreeNet" width={32} height={32} />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              فری‌نت
            </span>
          </Link>
          <div className="hidden sm:flex gap-4">
            <Link href="/about">
              <Button variant="ghost" className="cursor-pointer">درباره فری‌نت</Button>
            </Link>
            <Link href="/business">
              <Button variant="ghost" className="cursor-pointer">مشتریان تجاری</Button>
            </Link>
            <Link href="/users">
              <Button variant="ghost" className="cursor-pointer">کاربران</Button>
            </Link>
            <Link href="/login">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 cursor-pointer border-2 border-pink-400 shadow-md">
                ورود به حساب کاربری
              </Button>
            </Link>
            <Link href="/providers/register">
              <Button
                variant="outline"
                className="cursor-pointer border-2 border-purple-400 text-purple-700 hover:border-purple-600 hover:text-purple-900"
              >
                ثبت‌نام
              </Button>
            </Link>
          </div>
          <button
            className="sm:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {isOpen && (
          <div className="sm:hidden pb-4 animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              <Link href="/about" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">درباره فری‌نت</Button>
              </Link>
              <Link href="/business" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">مشتریان تجاری</Button>
              </Link>
              <Link href="/users" onClick={() => setIsOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">کاربران</Button>
              </Link>
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">ورود به حساب کاربری</Button>
              </Link>
              <Link href="/providers/register" onClick={() => setIsOpen(false)}>
                <Button variant="outline" className="w-full">ثبت‌نام</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
