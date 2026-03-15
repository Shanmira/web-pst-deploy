import type { Metadata } from "next";
import { RootProvider } from "@/provider/root";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Session } from "next-auth";
import "./globals.css";
import Navbar from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Toaster } from "@/components/ui/toaster";

const pjs = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pelayanan Statistik Terpadu - 1507",
  description:
    "Aplikasi Pelayanan Statistik BPS Kabupaten Tanjung Jabung Barat",
};

export default async function RootLayout({
  children,
  session,
}: Readonly<{
  children: React.ReactNode;
  session: Session;
}>) {

  const session = await getServerSession(authOptions)

  return (
    <html lang="en" className="scroll-smooth">
      <RootProvider session={session}>
        <body className={`${pjs} antialiased relative `}>
          <Navbar />
          <div className="m-auto">{children}</div>
          <Toaster></Toaster>
          <Footer />
        </body>
      </RootProvider>
    </html>
  );
}
