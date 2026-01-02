"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaBuilding, FaAward, FaCogs, FaArrowRight } from "react-icons/fa";
import { IconType } from "react-icons";

interface Service {
  name: string;
  link: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: IconType;
  services: Service[];
}

const ServicesSection = () => {
  const [activeTab, setActiveTab] = useState("setup");

  const categories: Category[] = [
    {
      id: "setup",
      name: "Business Setup",
      description:
        "End-to-end company formation and investment setup solutions in Saudi Arabia.",
      icon: FaBuilding,
      services: [
        {
          name: "Business Setup in Saudi Arabia",
          link: "/hire-us/business-setup",
        },
        { name: "MISA License (SAGIA)", link: "/hire-us/misa-license" },
        { name: "Hybrid Business Setup", link: "/hire-us/hybrid-setup" },
      ],
    },
    {
      id: "licensing",
      name: "Licensing & Compliance",
      description:
        "Commercial licensing, regulatory approvals, and compliance support.",
      icon: FaAward,
      services: [
        {
          name: "Commercial License (ISIC Activities)",
          link: "/hire-us/commercial-license",
        },
        { name: "SFDA Registration", link: "/hire-us/sfda" },
        { name: "SABER Certification", link: "/hire-us/saber" },
      ],
    },
    {
      id: "operations",
      name: "Operations & Imports",
      description:
        "Industrial expansion, import approvals, and operational support.",
      icon: FaCogs,
      services: [
        {
          name: "Industrial Production Setup",
          link: "/hire-us/industrial-production",
        },
        { name: "Import & Customs Clearance", link: "/hire-us/imports" },
        {
          name: "Regulated Product Compliance",
          link: "/hire-us/regulated-products",
        },
      ],
    },
  ];

  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <section className="section-tight w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADING ================= */}
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-4">
            Hire Us For
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-sm sm:text-base">
            Strategic consulting services tailored for businesses entering and
            expanding in Saudi Arabia.
          </p>
        </div>

        {/* ================= CATEGORY TABS ================= */}
        <div className="flex justify-center gap-3 flex-wrap mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full border text-sm font-semibold transition-all
                ${
                  activeTab === cat.id
                    ? "bg-emerald-600 text-white border-emerald-600 shadow-sm"
                    : "bg-white text-slate-700 border-slate-300 hover:border-emerald-400"
                }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.name}
            </button>
          ))}
        </div>

        {/* ================= CONTENT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left Info */}
          <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
            <activeCategory.icon className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
              {activeCategory.name}
            </h3>
            <p className="text-slate-700 max-w-md">
              {activeCategory.description}
            </p>
          </div>

          {/* Services Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeCategory.services.map((service, index) => (
              <Link
                key={index}
                href={service.link}
                className="group flex items-center justify-between p-5 rounded-xl
                           bg-white border border-slate-200
                           hover:border-emerald-500 hover:shadow-md
                           transition-all duration-300"
              >
                <p className="font-semibold text-slate-900 group-hover:text-emerald-700">
                  {service.name}
                </p>

                {/* Right Arrow */}
                <FaArrowRight className="text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
