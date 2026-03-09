"use client";

import useCartStore from "@/stores/cartStore";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

const ShoppingCartIcon = () => {
  const { cart, hasHydrated } = useCartStore();

  if (!hasHydrated) return null;

  const count = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Link href="/cart" className="relative group">
      <ShoppingCart
        className="w-[18px] h-[18px] text-gray-500 transition-colors duration-200 group-hover:text-gray-900"
      />
      {count > 0 && (
        <span
          className="absolute -top-[7px] -right-[7px] w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] font-bold animate-badgePulse"
          style={{
            background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
            color: "#1A1A2E",
          }}
        >
          {count}
        </span>
      )}
    </Link>
  );
};

export default ShoppingCartIcon;
