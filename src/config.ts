export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "cfa2bcfa-bcbf-4c88-ac80-b2ca73f55e47",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        ui: {
            title: "Asistente Legal IA",
            subtitle: "En línea - Gutiérrez Álvarez",
            footerText: "Potenciado por Agencia IA",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0936a]",
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        messages: {
            welcome: "Bienvenido a Gutiérrez Álvarez & Asociados. ¿En qué asunto legal podemos asistirle hoy?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Por favor intente nuevamente.",
            fallback: "Disculpe, no pude procesar su solicitud.",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+527441181324"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};