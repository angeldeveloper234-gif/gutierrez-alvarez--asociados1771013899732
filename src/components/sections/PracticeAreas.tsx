import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    { number: "01", title: "Litigio Estratégico", desc: "Defensa de alto impacto." },
    { number: "02", title: "Defensa Penal", desc: "Protección de libertad 24/7." },
    { number: "03", title: "Seguros y Amparos", desc: "Reclamaciones ante aseguradoras." },
    { number: "04", title: "Derecho Corporativo", desc: "Blindaje legal para empresas." }
];

export function PracticeAreas() {
    return (
        <section id="practice-areas" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                        Nuestras <span className="text-[#C6A87C] italic">Especialidades</span>
                    </h2>
                    <div className="h-1 w-24 bg-[#C6A87C]" />
                </motion.div>

                <div className="flex flex-col">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-t border-white/10 py-12 hover:bg-white/5 transition-colors duration-500 cursor-pointer"
                        >
                            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 px-4">
                                <div className="flex items-baseline gap-8 md:gap-16">
                                    <span className="text-sm font-mono text-zinc-500 group-hover:text-[#C6A87C] transition-colors">
                                        {area.number}
                                    </span>
                                    <h3 className="text-2xl md:text-4xl font-display font-medium text-white group-hover:text-[#C6A87C] transition-colors">
                                        {area.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8 md:w-1/3 justify-between">
                                    <p className="text-zinc-400 font-sans text-sm md:text-base">
                                        {area.desc}
                                    </p>
                                    <ArrowUpRight className="w-6 h-6 text-zinc-600 group-hover:text-[#C6A87C] group-hover:rotate-45 transition-all duration-300" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div className="border-t border-white/10" />
                </div>
            </div>
        </section>
    );
}