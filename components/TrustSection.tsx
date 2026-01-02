import {
  FaFileSignature,
  FaIdCard,
  FaGlobeAsia,
  FaFilm,
  FaBriefcase,
  FaPlayCircle,
  FaIndustry,
  FaClipboardCheck,
} from "react-icons/fa";

const TrustSection = () => {
  const features = [
    {
      title: "Your Ultimate Gateway to Permits, Compliance & Execution",
      description:
        "Saudi Arabia has become one of the world’s fastest-growing destinations for global events, business conferences, and investments. We help you navigate permits, compliance, and flawless execution.",
      icon: FaFileSignature,
    },
    {
      title: "Commercial License Acquisition in Saudi Arabia",
      description:
        "Obtaining a commercial license in Saudi Arabia can be complex. We simplify approvals, ISIC activities, and regulatory requirements end to end.",
      icon: FaIdCard,
    },
    {
      title: "Your Partner in Business Expansion to Saudi Arabia",
      description:
        "Expanding into Saudi Arabia can be daunting. Our experts ensure smooth market entry, compliant setup, and long-term scalability.",
      icon: FaGlobeAsia,
    },
    {
      title: "Gateway to Saudi Arabia’s Entertainment Market",
      description:
        "Saudi Arabia’s entertainment industry is transforming under Vision 2030. We help global brands tap into this booming sector.",
      icon: FaFilm,
    },
    {
      title: "Your Gateway to Business Success in the Kingdom",
      description:
        "We specialize in helping entrepreneurs and global companies establish a strong, compliant, and profitable presence in Saudi Arabia.",
      icon: FaBriefcase,
    },
    {
      title: "Starting & Succeeding in Saudi Arabia",
      description:
        "Starting a business in Saudi Arabia can be rewarding, but navigating legal and regulatory frameworks requires expert guidance.",
      icon: FaPlayCircle,
    },
    {
      title: "Manufacturing & Assembly in Saudi Arabia",
      description:
        "A comprehensive guide to manufacturing, assembly, and ‘Made in Saudi’ opportunities for global producers and investors.",
      icon: FaIndustry,
    },
    {
      title: "SABER, SFDA & Saudi Market Distribution",
      description:
        "From SABER certification and SFDA approvals to distribution strategy, we enable fast and compliant access to the Saudi market.",
      icon: FaClipboardCheck,
    },
  ];

  return (
    <section className="section w-full px-4 sm:px-6 lg:px-8 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-widest text-emerald-600 font-bold mb-3">
            Insights & Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Your Gateway to Doing Business in Saudi Arabia
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base">
            Expert insights, compliance guidance, and strategic knowledge to
            help businesses succeed in the Kingdom of Saudi Arabia.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-xl border border-gray-200 bg-white hover:border-emerald-500 hover:shadow-lg transition-all"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <feature.icon className="w-6 h-6" />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
