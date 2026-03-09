"use client";

import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, LayoutDashboard, LogOut } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

import { useAuth } from "@/providers/AuthProvider";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, isAdmin } = useAuth();
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
    router.push("/");
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
        ? "backdrop-blur-md bg-white/85 shadow-md border-b border-gray-100/60"
        : "bg-white/60 backdrop-blur-sm border-b border-gray-100"
        }`}
    >
      <div className="mx-auto px-4 sm:px-0 sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl flex items-center justify-between py-4 animate-slideDown">
        {/* LEFT – Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          {/* Animated diamond logo mark */}
          <span
            className="flex items-center justify-center w-8 h-8 rounded-md text-white text-sm font-bold shadow-md transition-transform duration-300 group-hover:scale-110"
            style={{ background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)" }}
          >
            CF
          </span>
          <span
            className="hidden md:block font-bold tracking-widest text-base uppercase transition-all duration-300"
            style={{
              fontFamily: "var(--font-playfair), serif",
              background: "linear-gradient(90deg, #1A1A2E 0%, #C9A84C 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ChicFusion
          </span>
        </Link>

        {/* RIGHT – Actions */}
        <div className="flex items-center gap-5">
          <SearchBar />

          <Link href="/" className="link-underline text-gray-500 hover:text-gray-900 transition-colors duration-200">
            <Home className="w-[18px] h-[18px]" />
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              className="link-underline text-gray-500 hover:text-gray-900 transition-colors duration-200 flex items-center gap-1"
              title="Admin Dashboard"
            >
              <LayoutDashboard className="w-[18px] h-[18px]" />
            </Link>
          )}

          <button
            className="relative text-gray-500 hover:text-gray-900 transition-colors duration-200 cursor-default"
            aria-label="Notifications"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span
              className="absolute -top-[6px] -right-[6px] w-[7px] h-[7px] rounded-full animate-badgePulse"
              style={{ background: "var(--cf-accent)" }}
            />
          </button>

          <ShoppingCartIcon />

          {user ? (
            <button
              onClick={handleLogout}
              className="btn-ripple flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)",
                color: "#fff",
              }}
            >
              <LogOut className="w-3 h-3" />
              Logout
            </button>
          ) : (
            <Link
              href="/signin"
              className="btn-ripple text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)",
                color: "#fff",
              }}
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};


export default Navbar;
