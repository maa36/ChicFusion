import ProductForm from "@/components/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewProductPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
                <Link href="/admin/products" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <ArrowLeft size={20} className="text-gray-500" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold font-playfair text-gray-800">Add New Product</h1>
                    <p className="text-gray-500 mt-1">Fill in the details to add a new product to your store.</p>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <ProductForm />
            </div>
        </div>
    );
}
