"use server";

import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth-server-utils";
import { revalidatePath } from "next/cache";

export async function createProductAction(data: {
    name: string;
    short_description: string;
    description: string;
    price: number;
    sizes: string[];
    colors: string[];
    images: Record<string, string>;
    category: string;
}) {
    if (!(await isAdmin())) {
        throw new Error("Unauthorized: Only admins can create products.");
    }

    const supabase = await createClient();
    const { error } = await supabase
        .from("products")
        .insert(data);

    if (error) {
        console.error("Error creating product:", error);
        throw new Error(error.message);
    }

    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true };
}

export async function deleteProductAction(id: string | number) {
    if (!(await isAdmin())) {
        throw new Error("Unauthorized: Only admins can delete products.");
    }

    const supabase = await createClient();
    const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Error deleting product:", error);
        throw new Error(error.message);
    }

    revalidatePath("/admin/products");
    revalidatePath("/");
    return { success: true };
}
