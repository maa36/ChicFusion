import { Package, Users, ShoppingBag, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { label: "Total Products", value: "0", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Total Users", value: "0", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Total Orders", value: "0", icon: ShoppingBag, color: "text-green-600", bg: "bg-green-50" },
        { label: "Revenue", value: "$0.00", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50" },
    ];

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-playfair text-gray-800">Dashboard Overview</h1>
                <p className="text-gray-500 mt-2">Welcome back! Here's what's happening today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                                    <Icon size={24} />
                                </div>
                                <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg">+0%</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-gray-500 text-sm font-medium">{stat.label}</span>
                                <span className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activities</h3>
                    <div className="flex flex-col gap-4">
                        <p className="text-sm text-gray-400 italic">No recent activities found.</p>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-dashed border-gray-200 hover:border-gray-800 hover:bg-gray-50 transition-all text-gray-600 hover:text-gray-800">
                            <Package size={24} />
                            <span className="text-sm font-medium">Add Product</span>
                        </button>
                        <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-dashed border-gray-200 hover:border-gray-800 hover:bg-gray-50 transition-all text-gray-600 hover:text-gray-800">
                            <Users size={24} />
                            <span className="text-sm font-medium">Add Admin</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
