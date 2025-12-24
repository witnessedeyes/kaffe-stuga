"use client";

import { useState, useEffect } from "react";
import { Plus, Search, MoreVertical, Edit2, Trash2, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminMenuPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch items here
        setLoading(false);
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-slate-900">Menu Management</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage your categories and menu items easily.</p>
                </div>
                <button className="bg-brown-900 text-cream px-8 py-3 rounded-full font-bold text-sm shadow-xl flex items-center gap-2 hover:bg-brown-800 transition-all">
                    <Plus size={18} /> Add New Item
                </button>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-md overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search menu items..."
                            className="w-full bg-white border border-slate-200 rounded-xl pl-12 pr-6 py-3 text-sm focus:ring-2 focus:ring-brown-300 outline-none transition-all"
                        />
                    </div>
                    <select className="bg-white border border-slate-200 rounded-xl px-6 py-3 text-sm font-bold text-slate-600 outline-none">
                        <option>All Categories</option>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-xs font-bold uppercase tracking-[0.15em] border-b border-slate-100">
                                <th className="px-8 py-6">Item Name</th>
                                <th className="px-8 py-6">Category</th>
                                <th className="px-8 py-6">Price</th>
                                <th className="px-8 py-6 text-center">Popular</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {/* Dummy rows for visual demo */}
                            {[
                                { name: "Hot Beef Sandwich", category: "Lunch", price: 14.95, popular: true },
                                { name: "Swedish Meatballs", category: "Dinner", price: 16.50, popular: true },
                                { name: "Biscuits & Gravy", category: "Breakfast", price: 9.95, popular: false },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="font-bold text-slate-900 group-hover:text-brown-700 transition-colors">{item.name}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{item.category}</span>
                                    </td>
                                    <td className="px-8 py-6 font-medium text-slate-600">${item.price.toFixed(2)}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-center">
                                            <button className={cn("p-2 rounded-lg transition-all", item.popular ? "text-yellow-500 bg-yellow-50" : "text-slate-300 hover:bg-slate-100")}>
                                                <Star size={18} fill={item.popular ? "currentColor" : "none"} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                                            <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
