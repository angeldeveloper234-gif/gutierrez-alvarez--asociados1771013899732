import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Firm Background" 
                    className="w-full h-full object-cover opacity-30 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/80 via-[#030303]/60 to-[#030303]" />
                <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-start text-left max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-8"
                >
                    <h1>
                        <span className="block text-white/40 italic text-3xl md:text-4xl mb-4 font-display">Defensa</span> 
                        <span className="block text-white text-5xl md:text-8xl font-bold tracking-tighter font-display">ESTRATÉGICA</span> 
                        <span className="block text-[#C6A87C] ml-10 md:ml-20 text-5xl md:text-8xl font-bold tracking-tighter font-display">INTEGRAL</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-xl text-lg md:text-xl text-zinc-300 mb-12 leading-relaxed font-sans border-l-2 border-[#C6A87C] pl-6"
                >
                    Protegemos su libertad y su patrimonio con rigor jurídico. No buscamos solo gestionar trámites; buscamos ganar casos.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <Button 
                        size="lg" 
                        className="bg-[#C6A87C] text-black hover:bg-[#b0936a] rounded-none px-10 py-6 text-lg tracking-wide font-semibold"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Consulta Inmediata
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                </motion.div>
            </div>

            {/* Floating Card */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-12 right-4 md:right-12 bg-white/5 backdrop-blur-md border border-white/10 p-6 max-w-xs hidden md:block"
            >
                <p className="text-[#C6A87C] font-display italic text-lg">Est. 2024</p>
                <p className="text-white text-sm uppercase tracking-widest mt-1">Litigio Estratégico</p>
            </motion.div>
        </section>
    );
}