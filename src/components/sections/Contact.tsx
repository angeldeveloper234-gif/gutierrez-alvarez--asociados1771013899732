import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Facebook } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Teléfono requerido"),
    message: z.string().min(10, "El mensaje es muy corto"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    {/* Info */}
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-display font-bold mb-12"
                        >
                            Contacto <span className="text-[#C6A87C]">Directo</span>
                        </motion.h2>

                        <div className="space-y-10 font-sans">
                            <div className="flex gap-6">
                                <MapPin className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="text-lg font-semibold mb-2">Ubicación</h4>
                                    <p className="text-zinc-400 leading-relaxed max-w-xs">
                                        Hilario Malpica 43, Fracc Costa Azul, 39850 Acapulco de Juárez, Gro., México
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Phone className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="text-lg font-semibold mb-2">Teléfono</h4>
                                    <a href="tel:+527441181324" className="text-zinc-400 hover:text-white transition-colors">
                                        +52 744 118 1324
                                    </a>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <Facebook className="w-6 h-6 text-[#C6A87C] shrink-0" />
                                <div>
                                    <h4 className="text-lg font-semibold mb-2">Redes Sociales</h4>
                                    <a 
                                        href="https://web.facebook.com/abogadosdigital/" 
                                        target="_blank" 
                                        rel="noreferrer" 
                                        className="text-zinc-400 hover:text-white transition-colors"
                                    >
                                        Facebook Oficial
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="mt-12 h-64 w-full grayscale invert contrast-125 brightness-75 rounded-lg overflow-hidden border border-white/10">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.678901234567!2d-99.87654321!3d16.87654321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDUyJzM1LjYiTiA5OcKwNTInMzUuNiJX!5e0!3m2!1sen!2smx!4v1600000000000!5m2!1sen!2smx" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-[#0a0a0a] p-8 md:p-12 border border-white/5">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="space-y-2">
                                <label className="text-sm font-sans text-zinc-500 uppercase tracking-wider">Nombre Completo</label>
                                <input
                                    {...register("name")}
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors font-display text-lg"
                                    placeholder="Escriba su nombre"
                                />
                                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-sm font-sans text-zinc-500 uppercase tracking-wider">Email</label>
                                    <input
                                        {...register("email")}
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors font-sans"
                                        placeholder="correo@ejemplo.com"
                                    />
                                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-sans text-zinc-500 uppercase tracking-wider">Teléfono</label>
                                    <input
                                        {...register("phone")}
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors font-sans"
                                        placeholder="+52 ..."
                                    />
                                    {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-sans text-zinc-500 uppercase tracking-wider">Asunto Legal</label>
                                <textarea
                                    {...register("message")}
                                    rows={4}
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-[#C6A87C] transition-colors font-sans resize-none"
                                    placeholder="Describa brevemente su situación..."
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-[#C6A87C] text-black hover:bg-[#b0936a] rounded-none py-6 text-lg font-semibold tracking-wide mt-8"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}