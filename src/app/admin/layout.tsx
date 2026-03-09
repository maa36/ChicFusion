import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import AdminNavbar from "@/components/AdminNavbar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // 1. Check user session
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    // console.log(user);
    if (!user) {
        redirect("/signin");
    }

    // 2. Check role from profiles
    const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

    if (error || profile?.role !== "admin") {
        // Redirect to home if not admin or error
        redirect("/");
    }

    return (
        <div className="flex gap-8 min-h-screen bg-gray-50/30">
            <AdminNavbar />
            <main className="flex-1 py-10 px-4">
                {children}
            </main>
        </div>
    );
}
