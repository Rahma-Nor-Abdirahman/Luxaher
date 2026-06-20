import React from "react";
import { Link } from "react-router-dom";
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMail,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#7C4DF3] text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* TOP FOOTER */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* BRAND */}
          <div>
            <h2 className="text-3xl font-serif tracking-widest text-white">
              LUXAHER
            </h2>

            <p className="text-sm tracking-[3px] text-[#E9D5FF] uppercase mt-2">
              Women's Fashion
            </p>

            <p className="mt-4 text-[#F5F3FF] text-sm leading-relaxed">
              Discover elegant, modern and timeless fashion designed
              for confident women around the world.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E9D5FF]">
              Quick Links
            </h3>

            <ul className="space-y-3 text-[#F5F3FF]">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/shop" className="hover:text-white transition">
                  Shop
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* CATEGORIES */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E9D5FF]">
              Categories
            </h3>

            <ul className="space-y-3 text-[#F5F3FF]">
              <li>Dresses</li>
              <li>Abayas</li>
              <li>Tops</li>
              <li>Bags</li>
              <li>Accessories</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E9D5FF]">
              Contact
            </h3>

            <p className="text-[#F5F3FF] text-sm">
              Mogadishu, Somalia
            </p>

            <p className="text-[#F5F3FF] text-sm mt-2">
              support@luxaher.com
            </p>

            <div className="flex items-center gap-4 mt-5">

              <a
                href="#"
                className="text-[#E9D5FF] hover:text-white transition"
              >
                <FiInstagram className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="text-[#E9D5FF] hover:text-white transition"
              >
                <FiFacebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="text-[#E9D5FF] hover:text-white transition"
              >
                <FiTwitter className="w-5 h-5" />
              </a>

              <a
                href="#"
                className="text-[#E9D5FF] hover:text-white transition"
              >
                <FiMail className="w-5 h-5" />
              </a>

            </div>
          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-[#A78BFA] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-[#E9D5FF] text-sm">
            © {new Date().getFullYear()} LUXAHER. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0 text-sm text-[#E9D5FF]">

            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms
            </a>

            <a href="#" className="hover:text-white transition">
              Shipping
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;