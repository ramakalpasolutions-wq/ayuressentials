import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CustomCursor from '@/components/common/CustomCursor';
import SmoothScroll from '@/components/common/SmoothScroll';
import CartDrawer from '@/components/product/CartDrawer';
import CartProvider from '@/context/CartContext';
import AuthProvider from '@/context/AuthContext';

export const metadata = {
  title: {
    default: 'Aarshadhaatu – Ancient Wisdom. Modern Wellness.',
    template: '%s | Aarshadhaatu',
  },
  description: 'Premium Ayurvedic solutions crafted for modern wellness and holistic living. GMP certified, lab-tested, doctor-recommended herbal supplements.',
  keywords: ['ayurveda', 'herbal supplements', 'natural wellness', 'organic', 'ayurvedic products', 'immunity', 'digestive care'],
  authors: [{ name: 'Aarshadhaatu' }],
  openGraph: {
    title: 'Aarshadhaatu – Ancient Wisdom. Modern Wellness.',
    description: 'Premium Ayurvedic solutions for modern wellness.',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'Aarshadhaatu',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aarshadhaatu – Ancient Wisdom. Modern Wellness.',
    description: 'Premium Ayurvedic solutions for modern wellness.',
    images: ['/og-image.jpg'],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <CartProvider>
            <SmoothScroll>
              <CustomCursor />
              <Navbar />
              <main>{children}</main>
              <Footer />
              <CartDrawer />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#1a1a1a',
                    color: '#F0EBE1',
                    border: '1px solid rgba(232,180,18,0.2)',
                  },
                  success: { iconTheme: { primary: '#E8B412', secondary: '#0A0A0A' } },
                }}
              />
            </SmoothScroll>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
