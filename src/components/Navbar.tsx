"use client";

import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50" 
        : "bg-white/80 backdrop-blur-md border-b border-gray-200/30"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-18">
          {/* Logo Section - Removed circle icon */}
          <Link 
            href="/" 
            className="flex items-center cursor-pointer group transition-all duration-300 hover:scale-105"
          >
            <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:via-pink-700 group-hover:to-indigo-700 transition-all duration-300">
              فری‌نت
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link href="/about">
              <Button 
                variant="ghost" 
                className="relative px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 group"
              >
                درباره فری‌نت
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
              </Button>
            </Link>
            <Link href="/business">
              <Button 
                variant="ghost" 
                className="relative px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 group"
              >
                مشتریان تجاری
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
              </Button>
            </Link>
            <Link href="/users">
              <Button 
                variant="ghost" 
                className="relative px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300 group"
              >
                کاربران
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:w-full transition-all duration-300"></span>
              </Button>
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/login">
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0">
                ورود به حساب کاربری
              </Button>
            </Link>
            <Link href="/providers/register">
              <Button
                variant="outline"
                className="px-6 py-2 rounded-full border-2 border-purple-400 text-purple-700 hover:border-purple-600 hover:text-purple-900 hover:bg-purple-50 transition-all duration-300 transform hover:scale-105"
              >
                ثبت‌نام
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-purple-600 transition-all duration-300 cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
                }`} 
              />
              <X 
                className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
                }`} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="py-4 space-y-2 border-t border-gray-200/50">
            <Link href="/about" onClick={() => setIsOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start px-4 py-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300"
              >
                درباره فری‌نت
              </Button>
            </Link>
            <Link href="/business" onClick={() => setIsOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start px-4 py-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300"
              >
                مشتریان تجاری
              </Button>
            </Link>
            <Link href="/users" onClick={() => setIsOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start px-4 py-3 text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-300"
              >
                کاربران
              </Button>
            </Link>
            <div className="pt-2 space-y-2">
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-full shadow-lg">
                  ورود به حساب کاربری
                </Button>
              </Link>
              <Link href="/providers/register" onClick={() => setIsOpen(false)}>
                <Button 
                  variant="outline" 
                  className="w-full border-2 border-purple-400 text-purple-700 hover:border-purple-600 hover:text-purple-900 hover:bg-purple-50 py-3 rounded-full"
                >
                  ثبت‌نام
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
