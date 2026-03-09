"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productFormSchema, ProductFormInputs } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, X, Upload } from "lucide-react";
import { toast } from "react-toastify";
import { createProductAction } from "@/app/actions/product-actions";

const ProductForm = () => {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<File[]>([]);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm<any>({
        resolver: zodResolver(productFormSchema),
        defaultValues: {
            sizes: [],
            colors: [],
        }
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setImages((prev) => [...prev, ...newFiles]);
            setValue("images", [...images, ...newFiles]);
        }
    };

    const removeImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        setImages(newImages);
        setValue("images", newImages);
    };

    const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => {
        setLoading(true);
        try {
            // 1. Upload images
            const imageUrls: Record<string, string> = {};

            // For simplicity, we'll use the color names as keys if available, 
            // otherwise just numeric keys for the images Record
            for (let i = 0; i < images.length; i++) {
                const file = images[i];
                const fileExt = file.name.split(".").pop();
                const fileName = `${crypto.randomUUID()}.${fileExt}`;
                const filePath = `${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from("products") // Make sure this bucket exists!
                    .upload(filePath, file);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from("products")
                    .getPublicUrl(filePath);

                // Using color name as key if provided, sequential otherwise
                const key = data.colors[i] || `image_${i}`;
                imageUrls[key] = publicUrl;
            }

            // 2. Insert product
            const { success } = await createProductAction({
                name: data.name,
                short_description: data.shortDescription,
                description: data.description,
                price: data.price,
                sizes: data.sizes,
                colors: data.colors,
                category: data.category,
                images: imageUrls,
            });

            if (success) {
                toast.success("Product created successfully!");
                reset();
                setImages([]);
                router.push("/admin/products");
            }

        } catch (error: any) {
            console.error(error);
            toast.error(error.message || "Failed to create product.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Basic Info */}
                <div className="space-y-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Product Name</label>
                        <input
                            {...register("name")}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            placeholder="e.g. Classic Denim Jacket"
                        />
                        {errors.name && <p className="text-xs text-red-500">{errors.name.message as string}</p>}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Short Description</label>
                        <input
                            {...register("shortDescription")}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            placeholder="Brief catchy summary"
                        />
                        {errors.shortDescription && <p className="text-xs text-red-500">{errors.shortDescription.message as string}</p>}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Description</label>
                        <textarea
                            {...register("description")}
                            rows={4}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            placeholder="Full product details..."
                        />
                        {errors.description && <p className="text-xs text-red-500">{errors.description.message as string}</p>}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Price ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            {...register("price")}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            placeholder="0.00"
                        />
                        {errors.price && <p className="text-xs text-red-500">{errors.price.message as string}</p>}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Category</label>
                        <select
                            {...register("category")}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all bg-white"
                        >
                            <option value="">Select a category</option>
                            <option value="t-shirts">T-shirts</option>
                            <option value="shoes">Shoes</option>
                            <option value="accessories">Accessories</option>
                            <option value="bags">Bags</option>
                            <option value="dresses">Dresses</option>
                            <option value="jackets">Jackets</option>
                            <option value="gloves">Gloves</option>
                        </select>
                        {errors.category && <p className="text-xs text-red-500">{errors.category.message as string}</p>}
                    </div>
                </div>

                {/* Attributes & Images */}
                <div className="space-y-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Sizes (comma separated)</label>
                        <input
                            placeholder="S, M, L, XL"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            onChange={(e) => setValue("sizes", e.target.value.split(",").map(s => s.trim()).filter(s => s !== ""))}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Colors (comma separated)</label>
                        <input
                            placeholder="Black, Blue, Red"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gray-800 outline-none transition-all"
                            onChange={(e) => setValue("colors", e.target.value.split(",").map(c => c.trim()).filter(c => c !== ""))}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-bold text-gray-700">Images</label>
                        <div className="flex flex-wrap gap-4 mt-2">
                            {images.map((file, idx) => (
                                <div key={idx} className="relative w-24 h-24 group">
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="w-full h-full object-cover rounded-xl border border-gray-100"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(idx)}
                                        className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                            <label className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-gray-800 hover:bg-gray-50 transition-all">
                                <Plus size={24} className="text-gray-400" />
                                <span className="text-[10px] text-gray-400 font-bold uppercase mt-1">Add</span>
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageChange}
                                />
                            </label>
                        </div>
                        {errors.images && <p className="text-xs text-red-500 mt-2">{errors.images.message as string}</p>}
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto px-8 py-4 bg-gray-800 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-900 transition-all disabled:opacity-50"
            >
                {loading ? (
                    <>
                        <Loader2 className="animate-spin" size={20} />
                        Creating Product...
                    </>
                ) : (
                    <>
                        <Upload size={20} />
                        Create Product
                    </>
                )}
            </button>
        </form>
    );
};

export default ProductForm;
