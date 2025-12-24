"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-cream py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl font-serif font-bold text-brown-900">Our Story</h1>
                        <p className="text-brown-400 font-bold uppercase tracking-widest text-sm">A Legacy of Comfort since 1978</p>
                    </div>

                    <div className="space-y-6 text-brown-700 leading-relaxed text-lg">
                        <p>
                            Nestled in the heart of Harris, Minnesota, Kaffe Stuga has been more than just a restaurant—it's a community gathering place where every meal is served with a side of nostalgia.
                        </p>
                        <p>
                            Founded by the Bergson family, our name "Kaffe Stuga" (meaning "Coffee Cottage" in Swedish) honors our deep Scandinavian roots. We started with a simple mission: to serve honest, home-cooked food that warms the soul.
                        </p>
                        <p>
                            Today, we continue that tradition using many of the same family recipes passed down through generations. From our hand-crimped pie crusts to our slow-roasted beef, we take no shortcuts.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-8 pt-8 border-t border-brown-100">
                        <div>
                            <h4 className="text-3xl font-serif font-bold text-brown-900">45+</h4>
                            <p className="text-xs text-brown-500 uppercase font-bold tracking-tighter">Years of Service</p>
                        </div>
                        <div>
                            <h4 className="text-3xl font-serif font-bold text-brown-900">100k+</h4>
                            <p className="text-xs text-brown-500 uppercase font-bold tracking-tighter">Pies Baked</p>
                        </div>
                        <div>
                            <h4 className="text-3xl font-serif font-bold text-brown-900">Local</h4>
                            <p className="text-xs text-brown-500 uppercase font-bold tracking-tighter">Community Favorite</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative aspect-square md:aspect-video lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
                >
                    <img
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Vintage Diner Interior"
                        className="w-full h-full object-cover grayscale-[0.2]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brown-900/60 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 text-cream">
                        <p className="font-serif italic text-xl">"It's not just coffee; it's a piece of Harris history."</p>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
