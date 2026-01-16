import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "METROAUTOCOOL Surabaya - Bengkel AC Mobil Terbaik & Terpercaya",
  description: "Bengkel AC mobil profesional di Surabaya. Denso Authorized, cuci evaporator tanpa bongkar, service kompresor. Libur tetap buka. 15+ tahun pengalaman di Ngagel Jaya.",
  keywords: ["bengkel ac mobil surabaya", "service ac mobil", "denso surabaya", "cuci evaporator", "ngagel jaya", "ac mobil tidak dingin"],
  authors: [{ name: "METROAUTOCOOL" }],
  openGraph: {
    title: "METROAUTOCOOL Surabaya - Bengkel AC Mobil Terpercaya",
    description: "15+ tahun pengalaman, Denso Authorized, peralatan canggih. Service AC mobil profesional di Surabaya.",
    type: "website",
    locale: "id_ID",
    siteName: "METROAUTOCOOL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
