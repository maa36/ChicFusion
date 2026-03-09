import ProductList from "@/components/ProductList";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category: string }>;
}) => {
  const category = (await searchParams).category;
  return (
    <div>
      {/* HERO BANNER */}
      <div className="relative aspect-[3/1] mb-16 rounded-2xl overflow-hidden shadow-2xl animate-fadeIn">
        <div className="animate-float w-full h-full">
          <Image
            src="/featured.jpg"
            alt="ChicFusion Featured Collection"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(26,26,46,0.70) 0%, transparent 60%)",
          }}
        />

        {/* Hero text */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-12">
          <p
            className="text-xs font-semibold tracking-[0.25em] uppercase mb-3 animate-fadeInUp stagger-1"
            style={{ color: "var(--cf-gold)" }}
          >
            New Collection
          </p>
          <h1
            className="text-white text-2xl md:text-4xl font-bold leading-tight max-w-xs animate-fadeInUp stagger-2"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Style Meets
            <br />
            Sophistication
          </h1>
          <p className="text-gray-300 text-sm mt-3 max-w-[220px] animate-fadeInUp stagger-3 hidden md:block">
            Discover premium pieces curated for every occasion.
          </p>
          <a
            href="#products"
            className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full self-start transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fadeInUp stagger-4 btn-ripple"
            style={{
              background: "linear-gradient(135deg, var(--cf-gold) 0%, var(--cf-gold-light) 100%)",
              color: "var(--cf-dark)",
            }}
          >
            Shop Now
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounceArrow">
          <ChevronDown className="w-5 h-5 text-white/60" />
        </div>
      </div>

      {/* PRODUCT LIST */}
      <div id="products">
        <ProductList category={category} params="homepage" />
      </div>
    </div>
  );
};

export default Homepage;
