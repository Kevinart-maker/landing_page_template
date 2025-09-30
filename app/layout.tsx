import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import "./index.css";
import { ThemeProvider } from 'next-themes';

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CLABED",
  description: "Join a platform where relationships drive revenue. A simple platform designed to help you share, grow and reach more people.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} antialiased`}
      >
      <ThemeProvider defaultTheme="system" enableSystem>
        {children}
      </ThemeProvider>
      </body>
    </html>
  );
}