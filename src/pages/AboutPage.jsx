import React from "react";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="bg-[#F5F3FF] text-[#2E1065] min-h-screen font-sans antialiased">

      {/* MAIN ABOUT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <div className="rounded-3xl overflow-hidden border border-[#DDD6FE] shadow-xl aspect-square">
            <img
              src="/src/assets/image.png"
              alt="Luxaher"
              className="w-full h-full object-cover"
            />
          </div>

          {/* CONTENT */}
          <div className="space-y-6">
            <span className="text-xs font-bold tracking-widest text-[#7C3AED] uppercase block">
              About LUXAHER
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#2E1065] leading-tight">
              We Always Make <br /> The Best Elegance
            </h2>

            <p className="text-[#5B21B6] text-sm leading-relaxed">
              At LUXAHER, we create modern modest fashion with premium quality
              and luxury purple-inspired design aesthetics.
            </p>

            {/* CONTACT BUTTON (LINK FIXED) */}
            <Link to="/contact" className="inline-block">
              <button className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] hover:from-[#6D28D9] hover:to-[#4C1D95] text-white px-8 py-3.5 rounded-full text-sm font-medium transition flex items-center gap-2 shadow-lg">
                Contact Us <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-4 py-16 border-t border-[#DDD6FE]">
        <div className="grid grid-cols-2 gap-8">

          {[
            ["1+", "Years Experience"],
            ["200+", "Orders Delivered"],
            ["190+", "Happy Clients"],
            ["15", "Awards"]
          ].map(([num, label]) => (
            <div key={label} className="bg-white p-6 rounded-2xl text-center shadow-sm border border-[#E9D5FF]">
              <p className="text-3xl font-black text-[#2E1065]">{num}</p>
              <p className="text-xs text-[#7C3AED]">{label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#7C3AED] text-white rounded-3xl p-12 text-center shadow-xl">
          
          <h2 className="text-3xl font-bold mb-4">
            Upgrade Your Wardrobe
          </h2>

          <Link to="/contact">
            <button className="bg-white text-[#4C1D95] px-8 py-3 rounded-full font-bold hover:scale-105 transition">
              Get Started
            </button>
          </Link>

        </div>
      </section>

      {/* 🌟 FOOTER (Hadda waxaa loo qaabeeyey si sax ah oo la mid ah style-ka CTA-ga) */}
      <footer className="max-w-7xl mx-auto px-4 pb-12">
        <div className="bg-gradient-to-r from-[#1E1B4B] via-[#4C1D95] to-[#7C3AED] text-white rounded-3xl p-12 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* BRAND */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-widest">LUXAHER</h3>
            <p className="text-[#E9D5FF] text-sm leading-relaxed">
              Premium women fashion brand crafted for modern elegance and timeless confidence.
            </p>

            <div className="flex gap-4 text-white pt-2">
              <FaFacebookF className="hover:text-[#E9D5FF] cursor-pointer transition text-lg" />
              <FaInstagram className="hover:text-[#E9D5FF] cursor-pointer transition text-lg" />
              <FaTwitter className="hover:text-[#E9D5FF] cursor-pointer transition text-lg" />
            </div>
          </div>

          {/* CONTACT */}
          <div className="space-y-4">
            <h4 className="font-bold border-b border-white/20 pb-2">Contact Us</h4>

            <div className="space-y-3">
              <p className="flex items-center gap-3 text-sm text-[#E9D5FF]">
                <MapPin className="w-4 h-4 text-white" /> Mogadishu, Somalia
              </p>

              <p className="flex items-center gap-3 text-sm text-[#E9D5FF]">
                <Phone className="w-4 h-4 text-white" /> +252 61 xxx xxxx
              </p>

              <p className="flex items-center gap-3 text-sm text-[#E9D5FF]">
                <Mail className="w-4 h-4 text-white" /> support@luxaher.com
              </p>
            </div>
          </div>

          {/* LINKS */}
          <div className="space-y-4">
            <h4 className="font-bold border-b border-white/20 pb-2">Quick Links</h4>

            <div className="flex flex-col gap-2.5 text-sm text-[#E9D5FF]">
              <Link to="/" className="hover:text-white transition w-fit">Home</Link>
              <Link to="/shop" className="hover:text-white transition w-fit">Shop</Link>
              <Link to="/contact" className="hover:text-white transition w-fit">Contact</Link>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}