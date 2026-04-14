import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from '@/components/CustomCursor';
import ScrollProgress from '@/components/ScrollProgress';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GOBT — Group of Blue Technicians | IoT, AI & Engineering Excellence',
  description:
    'GOBT builds practical, powerful, and affordable digital products. Experts in IoT, Space-Tech, Robotics, and AI-driven business solutions.',
  keywords: ['IoT', 'Robotics', 'Space-Tech', 'Agri-Tech', 'AI', 'Next.js', 'GOBT', 'Group of Blue Technicians'],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased bg-[#030712] selection:bg-cyan-500/30">
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
