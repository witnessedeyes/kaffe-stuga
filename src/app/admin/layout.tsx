import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Utensils, MessageSquare, LogOut, Coffee } from "lucide-react";
import AdminSidebar from "@/components/AdminSidebar";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session) {
        // This is double protection, middleware handles it usually
    }

    return (
        <div className="flex min-h-screen bg-slate-50">
            <AdminSidebar />
            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
                    <h2 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Control Panel</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-500 italic">Logged in as {session?.user?.name}</span>
                        <div className="w-8 h-8 rounded-full bg-slate-200" />
                    </div>
                </header>
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
