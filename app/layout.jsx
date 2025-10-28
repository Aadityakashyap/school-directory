import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "School Catalog",
  description: "Add and browse schools",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0b1021] text-gray-100`}
      >
        <Header />
        <main className="container mx-auto px-4 md:px-8 py-8">{children}</main>
        <footer className="border-t border-[#1c2342] mt-10">
          <div className="container mx-auto px-4 md:px-8 py-6 text-xs text-gray-500 flex flex-col md:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} School Catalog</span>
            <span className="text-gray-400">
              Built with Next.js & Tailwind CSS
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
