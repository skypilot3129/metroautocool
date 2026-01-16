'use client';

import { Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '6285258586262';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'Beranda', href: '#home' },
        { label: 'Layanan', href: '#services' },
        { label: 'Tentang', href: '#about' },
        { label: 'Galeri', href: '#gallery' },
        { label: 'Reservasi', href: '#reservation' },
    ];

    const handleWhatsAppClick = () => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Halo METROAUTOCOOL, saya ingin konsultasi tentang AC mobil saya.`, '_blank');
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200'
                : 'bg-transparent'
                }`}
        >
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg">
                            MA
                        </div>
                        <div>
                            <h1 className={`text-lg sm:text-xl font-black transition-colors ${isScrolled ? 'text-primary-dark' : 'text-white'}`}>
                                METROAUTOCOOL
                            </h1>
                            <p className={`text-xs font-semibold transition-colors ${isScrolled ? 'text-primary' : 'text-primary-light'}`}>
                                Denso Authorized
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-8">
                        {navItems.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className={`font-semibold transition-colors hover:text-primary ${isScrolled ? 'text-gray-700' : 'text-white hover:text-primary-light'
                                        }`}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <button
                                onClick={handleWhatsAppClick}
                                className="flex items-center gap-2 bg-gradient-to-r from-success to-emerald-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                            >
                                <Phone className="w-5 h-5" />
                                Hubungi Kami
                            </button>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className={`lg:hidden p-2 transition-colors ${isScrolled ? 'text-gray-700' : 'text-white'}`}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden mt-4 pt-4 border-t border-gray-200/30">
                        <div className="flex flex-col gap-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className={`font-semibold py-2 transition-colors ${isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-primary-light'
                                        }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <button
                                onClick={handleWhatsAppClick}
                                className="flex items-center justify-center gap-2 bg-gradient-to-r from-success to-emerald-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg"
                            >
                                <Phone className="w-5 h-5" />
                                Hubungi Kami
                            </button>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
