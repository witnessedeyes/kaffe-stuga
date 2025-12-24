import prisma from "@/lib/prisma";
import { Mail, CheckCircle, Clock, Trash2 } from "lucide-react";

export default async function AdminMessagesPage() {
    const messages = await prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900">Guest Messages</h1>
                <p className="text-slate-500 text-sm mt-1">Review and respond to inquiries from your customers.</p>
            </div>

            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-md divide-y divide-slate-100 overflow-hidden">
                {messages.length === 0 ? (
                    <div className="p-20 text-center space-y-4">
                        <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                            <Mail size={32} />
                        </div>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">No messages yet</p>
                    </div>
                ) : (
                    messages.map((msg) => (
                        <div key={msg.id} className="p-8 hover:bg-slate-50/50 transition-all group flex flex-col md:flex-row justify-between gap-6">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-brown-100 text-brown-900 rounded-full flex items-center justify-center font-bold">
                                        {msg.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{msg.name}</h4>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{msg.email}</p>
                                    </div>
                                </div>
                                <p className="text-slate-600 leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                    "{msg.message}"
                                </p>
                            </div>

                            <div className="flex md:flex-col justify-end gap-2 shrink-0">
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-400 px-3 py-1 rounded-full mb-2 h-fit">
                                    <Clock size={12} /> {new Date(msg.createdAt).toLocaleDateString()}
                                </div>
                                <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-green-50 text-green-700 font-bold text-xs hover:bg-green-100 transition-all">
                                    <CheckCircle size={16} /> Mark Read
                                </button>
                                <button className="flex items-center gap-2 px-6 py-2 rounded-xl bg-red-50 text-red-500 font-bold text-xs hover:bg-red-100 transition-all">
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
