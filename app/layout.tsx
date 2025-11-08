// Root layout component
// Wraps entire application with providers and global styles
// Sets up authentication context and metadata

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';

// Load Inter font from Google Fonts
// Used throughout the application for consistent typography
const inter = Inter({ subsets: ['latin'] });

// Metadata for SEO and social sharing
export const metadata: Metadata = {
  title: {
    default: 'VidConnect - Professional Video Conferencing Platform',
    template: '%s | VidConnect',
  },
  description: 'Experience the future of video conferencing with VidConnect. Crystal-clear HD video, lightning-fast connections, and enterprise-grade security for seamless team collaboration.',
  keywords: ['video conferencing', 'video meeting', 'team collaboration', 'HD video', 'secure communication'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vidconnect.app',
    siteName: 'VidConnect',
    title: 'VidConnect - Professional Video Conferencing',
    description: 'The modern platform for seamless video conferencing and team collaboration.',
    images: [
      {
        url: '/images/logo.png',
        width: 1200,
        height: 630,
        alt: 'VidConnect',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VidConnect - Professional Video Conferencing',
    description: 'Experience the future of video conferencing with VidConnect.',
    images: ['/images/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

/**
 * Root layout component
 * Provides:
 * - Global styles and fonts
 * - Authentication context provider
 * - HTML structure and metadata
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Authentication provider wraps entire app */}
        {/* This makes auth context available to all components */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
