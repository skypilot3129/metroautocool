'use client';

import { Calendar, Clock, Wrench, CheckCircle2, Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

const WHATSAPP_NUMBER = '6285258586262';

interface ReservationFormData {
    name: string;
    phone: string;
    carBrand: string;
    carType: string;
    service: string;
    date: string;
    time: string;
    issue: string;
}

const services = [
    'AC Flushing / Cuci Evaporator',
    'Service Kompresor',
    'Penggantian Evaporator',
    'Isi Freon',
    'General Check-up AC',
    'Lainnya'
];

const timeSlots = [
    '08:30 - 10:00',
    '10:00 - 12:00',
    '13:00 - 15:00',
    '15:00 - 17:00'
];

export default function ReservationSystem() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm<ReservationFormData>();

    const onSubmit = (data: ReservationFormData) => {
        const message = `🚗 *RESERVASI AC MOBIL*\n\n` +
            `Nama: ${data.name}\n` +
            `No. HP: ${data.phone}\n` +
            `Mobil: ${data.carBrand} ${data.carType}\n` +
            `Layanan: ${data.service}\n` +
            `Tanggal: ${data.date}\n` +
            `Waktu: ${data.time}\n` +
            `Keluhan: ${data.issue}`;

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            '_blank'
        );

        setIsSubmitted(true);
        reset();

        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <section id="reservation" className="section-padding bg-gradient-to-br from-surface to-white">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">
                        <span className="gradient-text">Reservasi Sekarang</span>
                    </h2>
                    <p className="text-text-secondary max-w-2xl mx-auto">
                        Hemat waktu Anda! Pesan slot service AC mobil terlebih dahulu agar tidak perlu menunggu lama di bengkel.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-border">
                        {isSubmitted ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6 float-animation">
                                    <CheckCircle2 className="w-10 h-10 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-text-primary mb-3">Reservasi Terkirim!</h3>
                                <p className="text-text-secondary">
                                    Tim kami akan segera menghubungi Anda via WhatsApp untuk konfirmasi.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                {/* Personal Info */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            Nama Lengkap *
                                        </label>
                                        <input
                                            {...register('name', { required: 'Nama harus diisi' })}
                                            type="text"
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            placeholder="Nama Anda"
                                        />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            No. WhatsApp *
                                        </label>
                                        <input
                                            {...register('phone', { required: 'No. HP harus diisi' })}
                                            type="tel"
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            placeholder="08xxxxxxxxxx"
                                        />
                                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                                    </div>
                                </div>

                                {/* Car Info */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            Merk Mobil *
                                        </label>
                                        <input
                                            {...register('carBrand', { required: 'Merk mobil harus diisi' })}
                                            type="text"
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            placeholder="Contoh: Toyota, Honda, dll"
                                        />
                                        {errors.carBrand && <p className="text-red-500 text-sm mt-1">{errors.carBrand.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            Tipe Mobil *
                                        </label>
                                        <input
                                            {...register('carType', { required: 'Tipe mobil harus diisi' })}
                                            type="text"
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                            placeholder="Contoh: Avanza, Jazz, dll"
                                        />
                                        {errors.carType && <p className="text-red-500 text-sm mt-1">{errors.carType.message}</p>}
                                    </div>
                                </div>

                                {/* Service Selection */}
                                <div>
                                    <label className="block text-sm font-semibold text-text-primary mb-2">
                                        <Wrench className="inline w-4 h-4 mr-1" />
                                        Jenis Layanan *
                                    </label>
                                    <select
                                        {...register('service', { required: 'Pilih jenis layanan' })}
                                        className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    >
                                        <option value="">Pilih Layanan...</option>
                                        {services.map((service) => (
                                            <option key={service} value={service}>{service}</option>
                                        ))}
                                    </select>
                                    {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>}
                                </div>

                                {/* Schedule */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            <Calendar className="inline w-4 h-4 mr-1" />
                                            Tanggal *
                                        </label>
                                        <input
                                            {...register('date', { required: 'Tanggal harus dipilih' })}
                                            type="date"
                                            min={new Date().toISOString().split('T')[0]}
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        />
                                        {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-text-primary mb-2">
                                            <Clock className="inline w-4 h-4 mr-1" />
                                            Waktu *
                                        </label>
                                        <select
                                            {...register('time', { required: 'Pilih waktu' })}
                                            className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        >
                                            <option value="">Pilih Waktu...</option>
                                            {timeSlots.map((slot) => (
                                                <option key={slot} value={slot}>{slot}</option>
                                            ))}
                                        </select>
                                        {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time.message}</p>}
                                    </div>
                                </div>

                                {/* Issue Description */}
                                <div>
                                    <label className="block text-sm font-semibold text-text-primary mb-2">
                                        Keluhan / Catatan
                                    </label>
                                    <textarea
                                        {...register('issue')}
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                        placeholder="Jelaskan keluhan AC mobil Anda (AC tidak dingin, berbau, dll)"
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-success to-green-500 hover:from-green-600 hover:to-green-600 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                                >
                                    <Send className="w-5 h-5" />
                                    Kirim Reservasi via WhatsApp
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
