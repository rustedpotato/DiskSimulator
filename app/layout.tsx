import type { Metadata } from "next";
import { Space_Mono, Syne, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import GSAPProvider from "@/components/GSAPProvider";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
});

const syne = Syne({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-syne",
});

const ibmPlex = IBM_Plex_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Visual DISK — Disk Scheduling Visualizer",
  description: "Interactive visualization of OS disk scheduling algorithms and seek times.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceMono.variable} ${syne.variable} ${ibmPlex.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="antialiased font-sans text-primary bg-void overflow-x-hidden selection:bg-accent-cyan/30">
        <GSAPProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto lg:ml-60 w-full" id="page-wrapper">
              <div className="max-w-[1440px] mx-auto w-full">
                {children}
              </div>
            </main>
          </div>
        </GSAPProvider>
      </body>
    </html>
  );
}
