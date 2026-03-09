"use client";

import useCartStore from "@/stores/cartStore";
import { ProductType } from "@/types";
import { ShoppingCart, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

const ProductCard = ({
  product,
  index = 0,
}: {
  product: ProductType;
  index?: number;
}) => {
  const [productTypes, setProductTypes] = useState({
    size: product.sizes[0],
    color: product.colors[0],
  });
  const [hovered, setHovered] = useState(false);

  const { addToCart } = useCartStore();

  const handleProductType = ({
    type,
    value,
  }: {
    type: "size" | "color";
    value: string;
  }) => {
    setProductTypes((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize: productTypes.size,
      selectedColor: productTypes.color,
    });
    toast.success("Added to cart ✓");
  };

  const staggerClass = `stagger-${Math.min(index + 1, 8)}`;

  return (
    <div
      className={`group animate-fadeInUp ${staggerClass} rounded-2xl overflow-hidden transition-all duration-400`}
      style={{
        boxShadow: hovered
          ? "0 20px 40px -8px rgba(26,26,46,0.18), 0 0 0 1.5px rgba(201,168,76,0.35)"
          : "0 4px 24px -4px rgba(26,26,46,0.10)",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        transition: "box-shadow 0.35s ease, transform 0.35s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* IMAGE */}
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-[2/3] overflow-hidden">
          <Image
            src={product.images[productTypes.color]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-108"
            style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-350"
            style={{
              background:
                "linear-gradient(to bottom, transparent 50%, rgba(26,26,46,0.80) 100%)",
              opacity: hovered ? 1 : 0,
            }}
          />

          {/* Quick view pill */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-full transition-all duration-350"
            style={{
              background: "rgba(201,168,76,0.90)",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(8px)",
            }}
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </div>
        </div>
      </Link>

      {/* PRODUCT DETAIL */}
      <div className="flex flex-col gap-4 p-4 bg-white">
        <div>
          <h2 className="font-semibold text-sm leading-snug" style={{ fontFamily: "var(--font-playfair), serif" }}>
            {product.name}
          </h2>
          <p className="text-xs text-gray-400 mt-1 line-clamp-2">{product.shortDescription}</p>
        </div>

        {/* PRODUCT TYPES */}
        <div className="flex items-center gap-4 text-xs">
          {/* SIZES */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-400 font-medium uppercase tracking-wider text-[10px]">Size</span>
            <select
              name="size"
              id={`size-${product.id}`}
              className="border border-gray-200 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-yellow-500 transition-colors duration-200"
              onChange={(e) =>
                handleProductType({ type: "size", value: e.target.value })
              }
            >
              {product.sizes.map((size) => (
                <option key={size} value={size}>
                  {size.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* COLORS */}
          <div className="flex flex-col gap-1">
            <span className="text-gray-400 font-medium uppercase tracking-wider text-[10px]">Color</span>
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() =>
                    handleProductType({ type: "color", value: color })
                  }
                  className="rounded-full transition-all duration-200"
                  style={{
                    padding: "2px",
                    border: `2px solid ${productTypes.color === color ? "var(--cf-gold)" : "transparent"
                      }`,
                    boxShadow:
                      productTypes.color === color
                        ? "0 0 0 1px rgba(201,168,76,0.4)"
                        : "none",
                  }}
                  aria-label={color}
                >
                  <div
                    className="w-[14px] h-[14px] rounded-full"
                    style={{ backgroundColor: color }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PRICE & ADD TO CART */}
        <div className="flex items-center justify-between mt-1">
          <p
            className="font-bold text-base transition-all duration-300"
            style={{
              color: hovered ? "var(--cf-gold)" : "#1A1A2E",
              fontFamily: "var(--font-playfair), serif",
            }}
          >
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={handleAddToCart}
            className="btn-ripple flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse-soft"
            style={{
              background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)",
              color: "#fff",
            }}
          >
            <ShoppingCart className="w-[14px] h-[14px]" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
