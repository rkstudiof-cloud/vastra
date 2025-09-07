
import "./globals.css";
export const metadata = { title: "Frono Ops", description: "Production + Procurement" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="max-w-6xl mx-auto p-4">
          <header className="py-3 flex items-center justify-between">
            <h1 className="text-xl font-semibold">Frono Ops</h1>
            <nav className="text-sm text-gray-500">dev</nav>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
