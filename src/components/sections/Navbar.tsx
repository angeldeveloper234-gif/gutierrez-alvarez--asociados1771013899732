import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "#practice-areas", label: "Áreas de Práctica" },
        { href: "#testimonials", label: "Testimonios" },
        { href: "#contact", label: "Contacto" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="text-xl md:text-2xl font-bold tracking-tight text-white font-display">
                    Gutiérrez Álvarez <span className="text-[#C6A87C]">&</span> Asociados
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-zinc-400 hover:text-[#C6A87C] transition-colors font-sans uppercase tracking-wider"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex items-center gap-4 ml-4">
                        <Button 
                            size="sm" 
                            className="bg-[#C6A87C] text-black hover:bg-[#b0936a] border-none rounded-none px-6 font-sans font-semibold"
                            onClick={() => window.location.href = "tel:+527441181324"}
                        >
                            <Phone className="w-4 h-4 mr-2" />
                            Llamar Ahora
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-[#030303] border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-lg font-medium text-zinc-300 hover:text-[#C6A87C] transition-colors font-display"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button 
                        className="w-full bg-[#C6A87C] text-black rounded-none"
                        onClick={() => window.location.href = "tel:+527441181324"}
                    >
                        Llamar Ahora
                    </Button>
                </motion.div>
            )}
        </nav>
    );
}