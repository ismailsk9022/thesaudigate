import Image from "next/image";
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            {/* Logo */}
            <Image
              src="/images/THELOGO.png"
              alt="THESAUDIGATE"
              width={180}
              height={40}
              priority
            />
            <p className="text-gray-600 text-sm leading-relaxed">
              Your trusted gateway to doing business in Saudi Arabia, offering
              end-to-end support across licensing, compliance, market entry, and
              long-term growth.
            </p>

            {/* Social */}
            <div className="flex space-x-4 mt-6">
              {[
                "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
                "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z",
                "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z",
              ].map((path, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-gray-400 hover:text-emerald-600 transition"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                "Business Setup in Saudi Arabia",
                "Commercial & MISA Licensing",
                "Regulatory Compliance (SFDA, SABER)",
                "Market Entry & Expansion",
                "Import & Customs Support",
                "Industrial & Manufacturing Setup",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-emerald-700 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              {[
                "About Us",
                "Why Saudi Arabia",
                "Insights & Resources",
                "Contact Us",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-emerald-700 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <p>Riyadh, Kingdom of Saudi Arabia</p>
              <p>info@thesaudigate.com</p>
              <p>Sunday – Thursday</p>
              <p>9:00 AM – 6:00 PM (KSA)</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          © 2025 THESAUDIGATE. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
