import { ProductsType, ProductType } from "@/types";
import Categories from "./Categories";
import ProductCard from "./ProductCard";
import Link from "next/link";
import Filter from "./Filter";
import { createClient } from "@/lib/supabase/client";

const ProductList = async ({ category, params }: { category: string, params: "homepage" | "products" }) => {
  const supabase = createClient();

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("category", category);
  }

  const { data: products, error } = await query.returns<ProductsType>();

  if (error) {
    console.error(error);
  }

  return (
    <div className="w-full">
      <Categories />
      {params === "products" && <Filter />}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
        {products?.slice(0, 6).map((product: ProductType, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      {products && products.length > 6 && (
        <div className="flex justify-end mt-8">
          <Link
            href={category ? `/products/?category=${category}` : "/products"}
            className="btn-ripple inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, #1A1A2E 0%, #C9A84C 100%)",
              color: "#fff",
            }}
          >
            View all products →
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductList;
