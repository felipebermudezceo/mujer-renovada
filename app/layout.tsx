import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Mujer Renovada | Lipo Láser Sin cirugía.",
  description:
    "Moldea tu figura, elimina grasa localizada y recupera tu confianza con lipo láser en Mujer Renovada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} font-sans antialiased`}>
  {children}
  <GoogleTagManager gtmId="GTM-5DNH23PS" />
</body>
    </html>
  );
}
