import Link from "next/link";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-black text-white">
        <div className="flex min-h-screen">

          <aside className="w-64 bg-zinc-900 p-6">
            <h1 className="text-2xl font-bold mb-8">
              Javier100K OS
            </h1>

            <nav className="space-y-4">

              <Link href="/dashboard" className="block">
                📊 Dashboard
              </Link>

              <Link href="/prospectos" className="block">
                👥 Prospectos
              </Link>

              <Link href="/ventas" className="block">
                💰 Ventas
              </Link>

              <Link href="/actividades" className="block">
                📞 Actividades
              </Link>

              <Link href="/finanzas" className="block">
                🏦 Finanzas
              </Link>

              <Link href="/metas" className="block">
                🎯 Metas
              </Link>

            </nav>
          </aside>

          <main className="flex-1 p-6">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}