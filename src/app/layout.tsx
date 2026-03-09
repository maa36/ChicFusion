import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import { createClient } from "@/lib/supabase/server";
import { AuthProvider } from "@/providers/AuthProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ChicFusion – Premium Fashion",
  description: "Discover premium fashion at ChicFusion. Style meets sophistication.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: { session } } = await supabase.auth.getSession();

  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        <AuthProvider initialSession={session} initialProfile={null}>
          <Navbar />
          <div className="mx-auto p-4 sm:px-0 sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-6xl">
            {children}
            <Footer />
          </div>
          <ToastContainer
            position="bottom-right"
            toastStyle={{
              background: "#1A1A2E",
              color: "#fff",
              borderLeft: "3px solid #C9A84C",
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
