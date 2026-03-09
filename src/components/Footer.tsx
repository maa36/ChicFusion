"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Send, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <footer className="mt-20 h-20" />; // Simple placeholder to avoid layout shift
  }

  return (
    <footer
      className="mt-20 rounded-t-[3rem] overflow-hidden animate-fadeIn border-t border-gray-100"
      style={{ background: "#fff" }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-xl text-white font-bold text-sm shadow-lg transition-transform duration-300 group-hover:scale-110"
                style={{ background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)" }}
              >
                CF
              </span>
              <span
                className="font-bold tracking-[0.2em] text-xl uppercase text-gray-800"
                style={{
                  fontFamily: "var(--font-playfair), serif",
                }}
              >
                ChicFusion
              </span>
            </Link>
            <p className="text-gray-500 leading-relaxed text-sm max-w-sm">
              Elevating your lifestyle with curated premium fashion. Experience the perfect blend of trend-setting style and timeless elegance.
            </p>
            <div className="flex items-center gap-4">
              {[
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "#" },
                { icon: <Facebook size={18} />, href: "#" },
                { icon: <Youtube size={18} />, href: "#" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 hover:border-gray-800 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6 lg:pl-12">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-800">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {["New Collection", "Best Sellers", "All Products", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-gray-500 text-sm hover:text-gray-800 transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-gray-800 transition-all duration-300 group-hover:w-3"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-800">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 mt-0.5" />
                <span>123 Fashion Blvd, Suite 500<br />New York, NY 10012</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gray-400" />
                <span>+1 (212) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gray-400" />
                <span>hello@chicfusion.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6 p-6 rounded-3xl bg-gray-50/50 border border-gray-50">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-gray-800">Newsletter</h4>
              <p className="text-xs text-gray-400 mt-2">Subscribe to get special offers and first look at new arrivals.</p>
            </div>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white border border-gray-100 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-gray-800 transition-all shadow-sm"
              />
              <button
                type="button"
                className="absolute right-2 top-1.5 p-1.5 bg-gray-800 text-white rounded-xl hover:bg-gray-900 transition-all duration-300 shadow-lg"
              >
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 font-medium">
            © 2025 ChicFusion. All rights reserved. Designed for premium experiences.
          </p>
          <div className="flex gap-8">
            {["Terms", "Privacy", "Cookies"].map((legal) => (
              <Link key={legal} href="/" className="text-xs text-gray-400 hover:text-gray-800 transition-colors uppercase tracking-widest font-bold">
                {legal}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
