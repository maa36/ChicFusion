"use client";
import {
  Footprints,
  Glasses,
  Briefcase,
  Shirt,
  ShoppingBasket,
  Hand,
  Venus,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const categories = [
  {
    name: "All",
    icon: <ShoppingBasket className="w-4 h-4" />,
    slug: "all",
  },
  {
    name: "T-shirts",
    icon: <Shirt className="w-4 h-4" />,
    slug: "t-shirts",
  },
  {
    name: "Shoes",
    icon: <Footprints className="w-4 h-4" />,
    slug: "shoes",
  },
  {
    name: "Accessories",
    icon: <Glasses className="w-4 h-4" />,
    slug: "accessories",
  },
  {
    name: "Bags",
    icon: <Briefcase className="w-4 h-4" />,
    slug: "bags",
  },
  {
    name: "Dresses",
    icon: <Venus className="w-4 h-4" />,
    slug: "dresses",
  },
  {
    name: "Jackets",
    icon: <Shirt className="w-4 h-4" />,
    slug: "jackets",
  },
  {
    name: "Gloves",
    icon: <Hand className="w-4 h-4" />,
    slug: "gloves",
  },
];

const Categories = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedCategory = searchParams.get("category");

  const handleChange = (value: string | null) => {
    const params = new URLSearchParams(searchParams);
    params.set("category", value || "all");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6 animate-fadeInUp">
      {categories.map((category, i) => {
        const isActive = category.slug === selectedCategory;
        return (
          <button
            key={category.name}
            className={`stagger-${Math.min(i + 1, 8)} animate-slideInLeft flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border`}
            style={{
              background: isActive
                ? "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)"
                : "transparent",
              color: isActive ? "#fff" : "#6b7280",
              borderColor: isActive ? "transparent" : "#e5e7eb",
              boxShadow: isActive
                ? "0 4px 14px rgba(201,168,76,0.35)"
                : "none",
              transform: isActive ? "scale(1.05)" : "scale(1)",
            }}
            onClick={() => handleChange(category.slug)}
          >
            {category.icon}
            {category.name}
          </button>
        );
      })}
    </div>
  );
};

export default Categories;
