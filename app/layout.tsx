import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'Personal Development Ebooks Platform',
    template: '%s | Personal Development Ebooks',
  },
  description: 'Discover and purchase premium ebooks on personal growth and development.',
  openGraph: {
    title: 'Personal Development Ebooks Platform',
    description: 'Discover and purchase premium ebooks on personal growth and development.',
    url: 'https://yourdomain.com', // Replace with actual domain
    siteName: 'Personal Development Ebooks',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg', // Add actual OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Personal Development Ebooks Platform',
    description: 'Discover and purchase premium ebooks on personal growth and development.',
    images: ['https://yourdomain.com/og-image.jpg'], // Add actual image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{await children}</body>
    </html>
  );
}
