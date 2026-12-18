import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { ArmarioLoader } from "@/components/ArmarioLoader";

export const metadata: Metadata = {
  title: "LOOKs · Vestidor virtual",
  description: "Pruébate tu ropa y la de cualquier tienda, compara dos looks y decide en segundos.",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "LOOKs" },
};

export const viewport: Viewport = { themeColor: "#f5f5f7", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh">
        <ArmarioLoader />
        <nav className="vidrio sticky top-0 z-30 border-b border-black/5">
          <div className="mx-auto flex h-12 max-w-7xl items-center gap-6 px-4 text-[13px]">
            <Link href="/" className="text-[15px] font-semibold tracking-tight">LOOKs</Link>
            <Link href="/armario" className="text-tenue hover:text-tinta">Armario</Link>
            <Link href="/comparar" className="text-tenue hover:text-tinta">Comparar</Link>
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
