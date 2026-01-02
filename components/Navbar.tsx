"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleSectionScroll = (sectionId: string) => {
    setMobileMenuOpen(false);

    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 500);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-11/12 sm:w-4/5">
      {/* Main Navbar */}
      <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-full py-2 sm:py-3 px-4 sm:px-6 shadow-xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/THELOGO.png"
              alt="THESAUDIGATE"
              width={180}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => router.push("/")}
              className="text-black hover:text-emerald-700 font-semibold text-sm"
            >
              Home
            </button>
            <button
              onClick={() => handleSectionScroll("features")}
              className="text-black hover:text-emerald-700 font-semibold text-sm"
            >
              Features
            </button>
            <button
              onClick={() => handleSectionScroll("services")}
              className="text-black hover:text-emerald-700 font-semibold text-sm"
            >
              Services
            </button>
            <Link
              href="/contact"
              className="px-4 py-2 text-xs bg-emerald-600 text-white rounded-full hover:bg-emerald-700 font-semibold"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen((p) => !p)}
            className="md:hidden p-2 rounded-full hover:bg-black/5"
          >
            <svg
              className="w-6 h-6 text-black"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 w-full bg-white rounded-2xl py-4 px-4 space-y-3 shadow-xl border">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              router.push("/");
            }}
            className="block w-full text-left px-4 py-2 text-black hover:bg-emerald-500/10 rounded-lg font-semibold text-sm"
          >
            Home
          </button>

          <button
            onClick={() => handleSectionScroll("features")}
            className="block w-full text-left px-4 py-2 text-black hover:bg-emerald-500/10 rounded-lg font-semibold text-sm"
          >
            Features
          </button>

          <button
            onClick={() => handleSectionScroll("services")}
            className="block w-full text-left px-4 py-2 text-black hover:bg-emerald-500/10 rounded-lg font-semibold text-sm"
          >
            Services
          </button>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-center px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
