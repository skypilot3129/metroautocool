'use client';

import Header from '@/components/Header';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import ServiceCard from '@/components/ServiceCard';
import ReservationSystem from '@/components/ReservationSystem';
import Image from 'next/image';
import {
  Wind,
  Settings,
  Sparkles,
  Snowflake,
  Award,
  Clock,
  Users,
  Star,
  CheckCircle2,
  MapPin,
  Phone,
  Gauge,
  Wrench,
  Shield,
  Calendar
} from 'lucide-react';

const WHATSAPP_NUMBER = '6285258586262';
const BUSINESS_ADDRESS = 'Jln. Sutorejo Utara 5 No.12, Surabaya';
const BUSINESS_HOURS = '08:00 - 17:00';

export default function Home() {
  return (
    <main className="bg-background">
      <Header />
      <FloatingWhatsApp />

      {/* Hero Section with Background Image */}
      <section id="home" className="relative pt-24 pb-20 overflow-hidden min-h-screen flex items-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_ac_workshop_1768552552810.png"
            alt="METROAUTOCOOL Workshop"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 via-primary/85 to-primary-dark/70"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"></div>
        </div>

        <div className="container-custom relative z-10 w-full">
          <div className="max-w-4xl mx-auto lg:mx-0">
            <div className="space-y-6 text-white">
              <div className="inline-block fade-in-up animate-float">
                <span className="badge bg-white/20 text-white border-white/30 backdrop-blur-md">
                  🏆 Denso Authorized Workshop
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight fade-in-up text-white">
                <span className="block">METROAUTOCOOL</span>
                <span className="block text-primary-light mt-3">Spesialis AC Terbaik</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 leading-relaxed font-medium max-w-3xl">
                Teknologi canggih untuk <span className="font-bold text-primary-light">cuci evaporator tanpa bongkar</span>,
                service kompresor profesional, dan perawatan AC mobil terpercaya di Surabaya.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <a
                  href="#reservation"
                  className="btn-primary text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 shadow-2xl hover:shadow-glow"
                >
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
                  Reservasi Sekarang
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-white hover:text-primary transition-all shadow-xl inline-flex items-center gap-2"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                  Konsultasi Gratis
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 pt-8 max-w-2xl">
                <div className="text-center backdrop-blur-md bg-white/10 p-3 sm:p-4 md:p-5 rounded-xl border border-white/20 hover:bg-white/20 transition-all">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-light">15+</div>
                  <div className="text-xs sm:text-sm text-white/80 font-medium mt-1">Tahun Pengalaman</div>
                </div>
                <div className="text-center backdrop-blur-md bg-white/10 p-3 sm:p-4 md:p-5 rounded-xl border border-white/20 hover:bg-white/20 transition-all">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-light">5000+</div>
                  <div className="text-xs sm:text-sm text-white/80 font-medium mt-1">Pelanggan Puas</div>
                </div>
                <div className="text-center backdrop-blur-md bg-white/10 p-3 sm:p-4 md:p-5 rounded-xl border border-white/20 hover:bg-white/20 transition-all">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-black text-primary-light">7</div>
                  <div className="text-xs sm:text-sm text-white/80 font-medium mt-1">Hari Buka</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-gradient-to-b from-background via-surface to-background">
        <div className="container-custom">
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-block mb-4">
              <span className="badge text-lg">⚡ Layanan Profesional</span>
            </div>
            <h2 className="text-5xl font-black mb-6">
              <span className="gradient-text">Layanan Kami</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto font-medium">
              Berbagai layanan AC mobil profesional dengan peralatan canggih dan teknisi bersertifikat
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Sparkles}
              title="AC Flushing / Cuci Evaporator"
              description="Teknologi canggih membersihkan evaporator tanpa perlu bongkar dashboard. Hemat waktu dan biaya!"
              features={[
                "Tanpa bongkar dashboard",
                "Hasil maksimal seperti baru",
                "Menghilangkan bau tidak sedap",
                "Meningkatkan performa AC"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, saya tertarik dengan layanan AC Flushing / Cuci Evaporator. Bisa dijelaskan lebih detail?"
            />

            <ServiceCard
              icon={Settings}
              title="Service Kompresor AC"
              description="Perbaikan dan penggantian kompresor AC mobil dengan sparepart original berkualitas tinggi."
              features={[
                "Diagnosa masalah akurat",
                "Sparepart original/berkualitas",
                "Garansi pekerjaan",
                "Teknisi berpengalaman"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, kompresor AC mobil saya bermasalah. Bisa dibantu?"
            />

            <ServiceCard
              icon={Wind}
              title="Penggantian Evaporator Denso"
              description="Authorized workshop Denso untuk penggantian evaporator dengan produk original bergaransi."
              features={[
                "Produk Denso original",
                "Bergaransi resmi",
                "Pemasangan profesional",
                "Hasil tahan lama"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, saya ingin tanya tentang penggantian Evaporator Denso untuk mobil saya."
            />

            <ServiceCard
              icon={Snowflake}
              title="Isi Freon AC Mobil"
              description="Pengisian freon dengan takaran tepat menggunakan alat ukur profesional untuk performa optimal."
              features={[
                "Freon berkualitas tinggi",
                "Takaran sesuai standar",
                "Deteksi kebocoran",
                "Harga kompetitif"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, AC mobil saya kurang dingin. Mungkin perlu isi freon?"
            />

            <ServiceCard
              icon={Gauge}
              title="General Check-up AC"
              description="Pemeriksaan menyeluruh sistem AC mobil untuk mencegah kerusakan dan menjaga performa."
              features={[
                "Diagnosa komprehensif",
                "Deteksi dini masalah",
                "Laporan kondisi AC",
                "Rekomendasi perawatan"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, saya mau check-up AC mobil secara menyeluruh."
            />

            <ServiceCard
              icon={Award}
              title="Konsultasi AC Gratis"
              description="Konsultasi gratis seputar masalah AC mobil Anda dengan teknisi berpengalaman kami."
              features={[
                "Konsultasi tanpa biaya",
                "Saran dari ahli",
                "Estimasi biaya jelas",
                "Respons cepat"
              ]}
              whatsappMessage="Halo METROAUTOCOOL, saya ingin konsultasi tentang masalah AC mobil saya."
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="badge text-lg">📸 Galeri</span>
            </div>
            <h2 className="text-5xl font-black mb-6">
              <span className="gradient-text">Peralatan & Fasilitas</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Peralatan canggih dan fasilitas modern untuk layanan AC mobil terbaik
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { src: "/images/hero_ac_workshop_1768552552810.png", title: "Workshop Profesional", desc: "Ruang kerja bersih & modern" },
              { src: "/images/ac_flushing_machine_1768552570718.png", title: "Mesin AC Flushing", desc: "Teknologi cuci evaporator otomatis" },
              { src: "/images/car_ac_compressor_1768552587487.png", title: "Kompresor AC", desc: "Sparepart original berkualitas" },
              { src: "/images/denso_evaporator_1768552604742.png", title: "Evaporator Denso", desc: "Produk Denso original bergaransi" },
              { src: "/images/workshop_exterior_1768552623444.png", title: "Tampak Depan", desc: "Lokasi strategis di Surabaya" },
              { src: "/images/happy_customer_1768551925551.png", title: "Pelayanan Prima", desc: "Kepuasan pelanggan prioritas kami" }
            ].map((item, index) => (
              <div key={index} className="card image-overlay group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg text-text-primary mb-1">{item.title}</h3>
                  <p className="text-text-secondary text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-gradient-to-br from-surface via-surface-dark to-surface">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/happy_customer_1768552640626.png"
                  alt="Pelayanan METROAUTOCOOL"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border-4 border-primary-light">
                <div className="text-5xl font-black text-primary">15+</div>
                <div className="text-sm font-bold text-text-secondary">Tahun Melayani</div>
              </div>
            </div>

            <div>
              <div className="inline-block mb-4">
                <span className="badge text-lg">💼 Tentang Kami</span>
              </div>
              <h2 className="text-5xl font-black mb-6">
                <span className="gradient-text">Cerita Kami</span>
              </h2>
              <div className="space-y-5 text-lg text-text-secondary leading-relaxed">
                <p className="font-medium">
                  Berawal dari sebuah garasi sempit yang tidak terpakai, kami memulai usaha ini dengan semangat
                  untuk memberikan layanan AC mobil terbaik di Surabaya.
                </p>
                <p>
                  Dengan kesamaan visi dan misi yang kami bangun, kami terus bergerak maju. Walaupun tantangan
                  dan kendala selalu kami hadapi, semangat juang menatap hari depan yang lebih baik membuat kami
                  semakin kuat.
                </p>
                <p className="font-bold text-primary text-xl">
                  Tahun ini sudah 15 tahun kami lalui. Sumber kekuatan kami adalah pelanggan kami yang setia.
                  Tuhan Menyertai :)
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 md:gap-6 mt-10">
                {[
                  { icon: Award, title: "Denso Authorized", desc: "Workshop resmi Denso" },
                  { icon: Clock, title: "Buka 7 Hari", desc: "Libur tetap buka" },
                  { icon: Users, title: "Teknisi Ahli", desc: "Bersertifikat & berpengalaman" },
                  { icon: Shield, title: "Bergaransi", desc: "Semua pekerjaan bergaransi" }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4 p-4 md:p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                      <item.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-text-primary text-base sm:text-lg break-words">{item.title}</div>
                      <div className="text-xs sm:text-sm text-text-secondary break-words">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Operating Hours Card */}
          <div className="mt-16 bg-white rounded-3xl shadow-2xl p-10 border border-border max-w-3xl mx-auto">
            <h3 className="text-3xl font-black mb-8 text-center text-text-primary">Jam Operasional</h3>
            <div className="space-y-4">
              {[
                { day: 'Senin', hours: BUSINESS_HOURS },
                { day: 'Selasa', hours: BUSINESS_HOURS },
                { day: 'Rabu', hours: BUSINESS_HOURS },
                { day: 'Kamis', hours: BUSINESS_HOURS },
                { day: 'Jumat', hours: BUSINESS_HOURS },
                { day: 'Sabtu', hours: BUSINESS_HOURS },
                { day: 'Minggu', hours: BUSINESS_HOURS },
              ].map((schedule) => (
                <div key={schedule.day} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                  <span className="font-bold text-lg text-text-primary">{schedule.day}</span>
                  <span className="text-text-secondary font-semibold">{schedule.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 p-5 bg-gradient-to-r from-success/10 to-success/5 rounded-2xl text-center border-2 border-success/20">
              <p className="font-black text-success text-xl">✅ Libur Nasional Tetap Buka!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="badge text-lg">⭐ Keunggulan</span>
            </div>
            <h2 className="text-5xl font-black mb-6">
              <span className="gradient-text">Mengapa Pilih Kami?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Teknologi Flushing',
                description: 'Cuci evaporator tanpa bongkar dashboard menggunakan mesin flushing otomatis terkini'
              },
              {
                icon: Award,
                title: 'Denso Authorized',
                description: 'Workshop resmi Denso dengan sparepart original bergaransi'
              },
              {
                icon: Shield,
                title: 'Garansi Pekerjaan',
                description: 'Semua pekerjaan dilengkapi garansi untuk kepuasan Anda'
              },
              {
                icon: Star,
                title: 'Harga Transparan',
                description: 'Estimasi biaya jelas tanpa biaya tersembunyi'
              }
            ].map((feature, index) => (
              <div key={index} className="card text-center p-8 hover:border-primary">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="font-black text-xl mb-3 text-text-primary">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation System */}
      <ReservationSystem />

      {/* Contact & Location */}
      <section id="contact" className="section-padding bg-gradient-to-b from-surface to-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="badge text-lg">📍 Lokasi</span>
            </div>
            <h2 className="text-5xl font-black mb-6">
              <span className="gradient-text">Temukan Kami</span>
            </h2>
            <p className="text-xl text-text-secondary">Lokasi strategis di Surabaya</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: "Alamat Workshop",
                  content: BUSINESS_ADDRESS,
                  highlight: true
                },
                {
                  icon: Phone,
                  title: "Telepon / WhatsApp",
                  content: "+62 852-5858-6262",
                  link: `https://wa.me/${WHATSAPP_NUMBER}`
                },
                {
                  icon: Clock,
                  title: "Jam Operasional",
                  content: `Senin - Minggu: ${BUSINESS_HOURS}`,
                  badge: "Libur tetap buka!"
                }
              ].map((item, index) => (
                <div key={index} className="card p-8 hover:border-primary">
                  <div className="flex items-start gap-5">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black text-xl mb-2 text-text-primary">{item.title}</h3>
                      {item.link ? (
                        <a href={item.link} className="text-primary hover:underline font-bold text-lg">
                          {item.content}
                        </a>
                      ) : (
                        <p className={`${item.highlight ? 'text-text-primary font-bold text-xl' : 'text-text-secondary font-medium text-lg'}`}>
                          {item.content}
                        </p>
                      )}
                      {item.badge && (
                        <div className="mt-3">
                          <span className="inline-block px-4 py-2 bg-success/10 text-success font-bold rounded-full text-sm border border-success/20">
                            ✅ {item.badge}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.2808505677634!2d112.75327731477525!3d-7.2662305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fb4e3e8e0e0f%3A0x0!2sJl.%20Sutorejo%20Utara%205%20No.12%2C%20Surabaya!5e0!3m2!1sen!2sid!4v1620000000000!5m2!1sen!2sid"
                width="100%"
                height="500"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center font-black text-primary text-2xl shadow-xl">
                  MA
                </div>
                <div>
                  <h3 className="text-2xl font-black">METROAUTOCOOL</h3>
                  <p className="text-sm text-primary-light font-semibold">Denso Authorized</p>
                </div>
              </div>
              <p className="text-white/90 leading-relaxed font-medium">
                Spesialis AC mobil terpercaya di Surabaya sejak 15+ tahun.
                Teknologi canggih, harga terjangkau, hasil maksimal.
              </p>
            </div>

            <div>
              <h4 className="font-black text-xl mb-6 text-primary-light">Layanan Kami</h4>
              <ul className="space-y-3 text-white/80">
                {[
                  'AC Flushing / Cuci Evaporator',
                  'Service Kompresor',
                  'Penggantian Evaporator Denso',
                  'Isi Freon AC Mobil',
                  'General Check-up'
                ].map((service, index) => (
                  <li key={index} className="flex items-center gap-2 hover:text-white transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary-light flex-shrink-0" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black text-xl mb-6 text-primary-light">Kontak</h4>
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-primary-light" />
                  <span className="font-medium">{BUSINESS_ADDRESS}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-primary-light" />
                  <span className="font-bold">+62 852-5858-6262</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 flex-shrink-0 text-primary-light" />
                  <span className="font-medium">Senin - Minggu: {BUSINESS_HOURS}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            <p className="font-semibold">© 2026 METROAUTOCOOL Surabaya. All rights reserved.</p>
            <p className="mt-2 text-sm">Bengkel AC Mobil Terpercaya di Surabaya | Denso Authorized Workshop</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
