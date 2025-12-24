import prisma from "@/lib/prisma";
import { Utensils, MessageSquare, Star, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
    const menuItemsCount = await prisma.menuItem.count();
    const messagesCount = await prisma.contactMessage.count({ where: { isRead: false } });
    const popularItemsCount = await prisma.menuItem.count({ where: { popular: true } });

    const stats = [
        { name: "Total Menu Items", value: menuItemsCount, icon: Utensils, color: "text-blue-600", bg: "bg-blue-50" },
        { name: "New Messages", value: messagesCount, icon: MessageSquare, color: "text-green-600", bg: "bg-green-50" },
        { name: "Popular Dishes", value: popularItemsCount, icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
        { name: "Avg Rating", value: "4.6", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
    ];

    return (
        <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-slate-900">Dashboard Overview</h1>
                    <p className="text-slate-500 text-sm mt-1">Quick summary of your restaurant's performance.</p>
                </div>
                <button className="bg-brown-900 text-cream px-6 py-2 rounded-full font-bold text-sm shadow-lg hover:bg-brown-800 transition-all">
                    Generate Monthly Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4">
                            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.name}</p>
                                <h3 className="text-3xl font-serif font-bold text-slate-900 mt-1">{stat.value}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="font-serif font-bold text-xl mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-4 items-start pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                                <div className="w-10 h-10 rounded-full bg-slate-100 shrink-0" />
                                <div className="space-y-1">
                                    <p className="text-sm text-slate-900 font-medium">New contact message from <span className="font-bold">John Smith</span></p>
                                    <p className="text-xs text-slate-400">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-brown-50 text-brown-400 rounded-full flex items-center justify-center">
                        <TrendingUp size={40} />
                    </div>
                    <h3 className="font-serif font-bold text-xl">System Status</h3>
                    <p className="text-slate-500 text-sm max-w-xs">All systems are running smoothly. Your database is synced with Supabase.</p>
                </div>
            </div>
        </div>
    );
}
