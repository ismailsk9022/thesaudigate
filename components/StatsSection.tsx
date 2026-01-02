"use client";

import { useEffect, useState } from "react";

const StatsSection = () => {
  const stats = [
    { value: "12+", label: "Years of Saudi Market Expertise" },
    { value: "1,000+", label: "Businesses Enabled in KSA" },
    { value: "98%", label: "Client Retention Rate" },
    { value: "100%", label: "Regulatory Compliance Record" },
    { value: "500+", label: "Licenses & Permits Executed" },
    { value: "25+", label: "Industries Served" },
    { value: "Vision 2030", label: "Aligned Strategic Projects" },
    { value: "24/7", label: "Dedicated Client Support" },
  ];

  const partners = [
    "Ministry of Investment (MISA)",
    "Saudi Business Center",
    "Ministry of Commerce",
    "ZATCA",
    "SFDA",
    "SABER Platform",
    "Saudi Customs",
    "Monsha’at",
    "Vision 2030 Programs",
    "NEOM",
    "MODON",
    "Royal Commission for Jubail & Yanbu",
    "Saudi Chambers",
    "Saudi Exports Development Authority",
    "CST (Communications & IT)",
    "General Entertainment Authority",
    "Tourism Development Fund",
    "Saudi Industrial Development Fund (SIDF)",
    "SDAIA",
    "National Investment Strategy",
    "MAWANI (Ports Authority)",
    "Ministry of Tourism",
    "Digital Government Authority",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % partners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [partners.length]);

  const visiblePartners = Array.from(
    { length: 4 },
    (_, i) => partners[(currentIndex + i) % partners.length]
  );

  return (
    <section className="section-tight w-full bg-gradient-to-b from-emerald-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= STATS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-5 sm:p-6 text-center
                         border border-emerald-100
                         shadow-sm hover:shadow-lg
                         transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-black text-emerald-600 mb-2">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base text-slate-600 font-semibold leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ================= TRUST STATEMENT ================= */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest text-emerald-600 font-bold mb-3">
            Government • Vision 2030 • Industrial Authorities
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Trusted by Saudi Arabia’s Core Regulatory & Growth Institutions
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mx-auto">
            Our work aligns with Saudi Vision 2030 through direct engagement
            with ministries, authorities, and giga projects driving the
            Kingdom’s economic transformation.
          </p>
        </div>

        {/* ================= PARTNERS ================= */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visiblePartners.map((partner, index) => (
              <div
                key={index}
                className="
          w-full
          min-h-[56px]
          px-4 py-3
          bg-white
          rounded-xl
          border border-emerald-200
          flex items-center justify-center
          text-center
          shadow-sm
          hover:shadow-md
          transition-all duration-300
        "
              >
                <span className="text-sm sm:text-[15px] font-semibold text-slate-700 leading-snug">
                  {partner}
                </span>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: Math.ceil(partners.length / 4) }).map(
              (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex((i * 4) % partners.length)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    Math.floor(currentIndex / 4) === i
                      ? "bg-emerald-600 w-8"
                      : "bg-emerald-300 w-2.5 hover:bg-emerald-400"
                  }`}
                />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
