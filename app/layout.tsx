import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500"], // Regular and Medium weights
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "UX4G Design System",
  description: "A design system for Indian Government digital services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        className={`${notoSans.variable} font-sans bg-white text-neutral-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}