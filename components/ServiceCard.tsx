'use client';

import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    whatsappMessage: string;
}

const WHATSAPP_NUMBER = '6285258586262';

export default function ServiceCard({ icon: Icon, title, description, features, whatsappMessage }: ServiceCardProps) {
    const handleWhatsAppClick = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
            '_blank'
        );
    };

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 border border-gray-200 p-6 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md">
                <Icon className="w-8 h-8 text-white" />
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-3">
                {title}
            </h3>

            <p className="text-gray-600 mb-4">
                {description}
            </p>

            <ul className="space-y-2 mb-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></span>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            <button
                onClick={handleWhatsAppClick}
                className="w-full bg-gradient-to-r from-primary to-primary-light hover:shadow-lg text-white py-3 rounded-lg font-semibold transition-all hover:-translate-y-0.5"
            >
                Konsultasi Sekarang
            </button>
        </div>
    );
}
