"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Package, PlusCircle, Home, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const AdminNavbar = () => {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.refresh();
        router.push("/");
    };

    const navItems = [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Products", href: "/admin/products", icon: Package },
        { name: "New Product", href: "/admin/products/new", icon: PlusCircle },
    ];

    return (
        <nav className="flex flex-col gap-2 w-64 border-r border-gray-100 min-h-[calc(100vh-100px)] p-6 bg-white/50 backdrop-blur-sm">
            <div className="mb-8">
                <h2 className="text-xl font-bold font-playfair bg-gradient-to-r from-gray-800 to-gray-500 bg-clip-text text-transparent">
                    Admin Panel
                </h2>
            </div>

            <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                ? "bg-gray-800 text-white shadow-lg shadow-gray-200"
                                : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                                }`}
                        >
                            <Icon size={18} />
                            <span className="text-sm font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col gap-2">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-all duration-300"
                >
                    <Home size={18} />
                    <span className="text-sm font-medium">Back to Site</span>
                </Link>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all duration-300"
                >
                    <LogOut size={18} />
                    <span className="text-sm font-medium">Logout</span>
                </button>
            </div>
        </nav>
    );
};


export default AdminNavbar;
