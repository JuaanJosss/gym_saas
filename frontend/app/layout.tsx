import './globals.css'
import Aside from "@/src/components/common/aside/Aside";
import ModalProvider from "@/src/components/Modal/provider/ModalProvider";
import AlertProvider from "@/src/components/Alert/provider/AlertProvider";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <AlertProvider>
          <ModalProvider>
            <main className="overflow-hidden flex h-screen w-screen">
              <Aside />
              <section className="w-10/12 bg-gray-100">
                {children}
              </section>
            </main>
          </ModalProvider>
        </AlertProvider>
      </body>
    </html>
  );
}
