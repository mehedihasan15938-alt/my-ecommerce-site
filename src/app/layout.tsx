
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: {
    default: 'Barakha Shop Ltd - Your One-Stop Shop',
    template: '%s | Barakha Shop Ltd',
  },
  description: 'Discover a wide range of quality products at Barakha Shop Ltd. From electronics and apparel to home goods and more, we offer the best deals and an exceptional shopping experience.',
  keywords: ['Barakha Shop', 'online shopping', 'e-commerce', 'electronics', 'apparel', 'home goods', 'bangladesh', 'dhaka', 'best deals'],
  openGraph: {
    title: 'Barakha Shop Ltd - Your One-Stop Shop',
    description: 'Your destination for quality products and amazing deals.',
    type: 'website',
    url: 'https://barakhashop.com', // Replace with your actual domain
    images: [
      {
        url: 'https://placehold.co/1200x630.png', // Replace with a link to a good promotional image
        width: 1200,
        height: 630,
        alt: 'Barakha Shop Ltd Promotional Image',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Barakha Shop Ltd',
    description: 'The best products, just a click away.',
    images: ['https://placehold.co/1200x630.png'], // Replace with a link to a good promotional image
  },
  robots: 'index, follow',
  manifest: '/site.webmanifest', // You would need to create this file
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
