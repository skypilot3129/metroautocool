'use client';

import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '6285258586262';

export default function FloatingWhatsApp() {
    const handleClick = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=Halo METROAUTOCOOL, saya ingin bertanya tentang service AC mobil.`,
            '_blank'
        );
    };

    return (
        <button
            onClick={handleClick}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-success to-emerald-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform animate-pulse-glow"
        >
            <MessageCircle size={24} />
        </button>
    );
}
