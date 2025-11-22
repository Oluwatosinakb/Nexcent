import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import Navbar from './components/navbar';
import Hero from './components/hero';
import OurClients from './components/ourclient';
import ManageYourCommunity from './components/ManageYourCommunty';
import LocalBussinessReinvent from './components/LocalBussinessReinvent';
import SiteFooter from './components/SiteFooter';
import CustomerTestimonial from './components/CustomerTestimonial';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400'],
});

export const metadata: Metadata = {
  title: 'Nexcent',
  description: '',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body
        className={`
          ${poppins.className}
          bg-white text-gray-900
          dark:bg-[#0f172a] dark:text-gray-100
          transition-colors duration-300
        `}
      >
        <main className="min-h-screen">
          <Navbar />
          <Hero />
          <OurClients />
          <ManageYourCommunity />
          <LocalBussinessReinvent />
          <SiteFooter />
          <CustomerTestimonial />
          {children}
        </main>
      </body>
    </html>
  );
}