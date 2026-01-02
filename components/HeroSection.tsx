"use client";

import Link from "next/link";

const HeroSection = () => {
  return (
    <section
      className="
        relative w-full overflow-hidden
        h-screen lg:h-[85vh] xl:h-[80vh]
      "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
          maskImage:
            "radial-gradient(circle at center, black 55%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black 55%, transparent 100%)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />

      {/* Content */}
      <div
        className="
          relative z-10 h-full flex items-center
          pt-20 sm:pt-24 lg:pt-28 xl:pt-32
        "
      >
        <div
          className="
            mx-auto w-full px-4 sm:px-6 lg:px-8
            max-w-7xl lg:max-w-5xl xl:max-w-4xl
          "
        >
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Heading (SOLID COLOR) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight animate-fade-in-up">
              <span className="block text-emerald-700 drop-shadow-sm">
                A Saudi Agency That Thrives on Your Success
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 text-lg sm:text-xl text-gray-900 max-w-3xl leading-relaxed font-medium animate-fade-in-up delay-100">
              We are a consulting agency helping businesses build a powerful
              presence in Saudi Arabia and align with{" "}
              <strong>Saudi Vision 2030</strong>. From company setup to
              regulatory approvals, we make expansion seamless and compliant.
            </p>

            {/* CTA */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up delay-200">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-black rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 shadow-lg shadow-emerald-500/40 hover:-translate-y-1"
              >
                Our Services
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base sm:text-lg font-black rounded-xl text-emerald-700 bg-white/80 hover:bg-white transition-all duration-300 shadow-lg border border-emerald-500/30 hover:-translate-y-1"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1.4s ease-out forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
