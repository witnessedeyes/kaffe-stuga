"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Coffee, Lock, User, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const result = await signIn("credentials", {
            username,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("Invalid username or password");
            setLoading(false);
        } else {
            router.push("/admin");
        }
    };

    return (
        <main className="min-h-screen bg-brown-900 flex items-center justify-center p-6">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

            <div className="max-w-md w-full relative z-10">
                <div className="bg-cream rounded-[2.5rem] p-10 shadow-2xl space-y-8">
                    <div className="text-center space-y-2">
                        <div className="w-16 h-16 bg-brown-800 text-cream rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Coffee size={32} />
                        </div>
                        <h1 className="text-3xl font-serif font-bold text-brown-900">Admin Login</h1>
                        <p className="text-brown-500 text-sm">Welcome back, Kaffe Stuga Team.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-brown-900 uppercase tracking-widest ml-1">Username</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-brown-50 border border-brown-100 rounded-2xl pl-12 pr-6 py-4 focus:ring-2 focus:ring-brown-300 outline-none transition-all"
                                    placeholder="admin"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-brown-900 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-400" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-brown-50 border border-brown-100 rounded-2xl pl-12 pr-6 py-4 focus:ring-2 focus:ring-brown-300 outline-none transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm text-center font-medium bg-red-50 py-2 rounded-lg">{error}</p>}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-brown-800 text-cream py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brown-700 disabled:opacity-50 transition-all shadow-xl"
                        >
                            {loading ? "Authenticating..." : "Sign In"}
                            <ArrowRight size={20} />
                        </button>
                    </form>

                    <p className="text-center text-brown-400 text-xs">
                        Restricted access. Unauthorised attempts are logged.
                    </p>
                </div>
            </div>
        </main>
    );
}
