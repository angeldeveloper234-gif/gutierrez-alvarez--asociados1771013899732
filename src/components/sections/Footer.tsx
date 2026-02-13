import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white py-24 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-8xl font-display font-bold tracking-tighter text-white/90 mb-8"
                >
                    GUTIÉRREZ <span className="text-[#C6A87C]">&</span> ÁLVAREZ
                </motion.h2>
                <p className="text-zinc-500 font-sans text-sm uppercase tracking-widest">
                    © {new Date().getFullYear()} Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}