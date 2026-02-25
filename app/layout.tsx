import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'QA Elite | Professional Automation Testing Services',
  description:
    'Complete automation testing frameworks — Playwright, Cypress, Appium, JMeter/k6. Selenium migration, CI/CD, training & more. ₹50,000 for 100 test cases.',
  keywords: 'Playwright, Cypress, Automation Testing, Selenium Migration, QA Framework, CI/CD, Appium, JMeter, k6, TypeScript',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="bg-qa-bg text-qa-text antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* Back to top */}
        <BackTop />
      </body>
    </html>
  );
}

/* ── Back-to-top (client island) ── */
import BackTop from '@/components/BackTop';
