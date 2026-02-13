import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
    {
        quote: "Juventud, experiencia e innovación. Explican cada detalle para que esté tranquilo con mi asunto.",
        author: "David Jiménez Fombona"
    },
    {
        quote: "Abogados que prestan un excelente servicio al cliente, con un lugar agradable para buscar soluciones.",
        author: "Eduardo Torres León"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#0a0a0a] text-white overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[80vh]">
                {/* Image Side */}
                <div className="relative h-[50vh] md:h-auto">
                    <img 
                        src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop" 
                        alt="Legal Office" 
                        className="absolute inset-0 w-full h-full object-cover grayscale contrast-125"
                    />
                    <div className="absolute inset-0 bg-[#C6A87C]/20 mix-blend-multiply" />
                </div>

                {/* Content Side */}
                <div className="flex flex-col justify-center p-12 md:p-24 bg-[#030303] relative">
                    <Quote className="w-12 h-12 text-[#C6A87C] mb-12 opacity-50" />
                    
                    <div className="space-y-16">
                        {items.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                            >
                                <p className="text-xl md:text-2xl font-display leading-relaxed text-zinc-200 mb-6 italic">
                                    "{item.quote}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="h-[1px] w-12 bg-[#C6A87C]" />
                                    <span className="text-sm font-sans uppercase tracking-widest text-[#C6A87C]">
                                        {item.author}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}