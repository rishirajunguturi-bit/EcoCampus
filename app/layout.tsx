import type {Metadata} from 'next';
import './globals.css'; // Global styles
import LayoutWrapper from '@/components/LayoutWrapper';

export const metadata: Metadata = {
  title: 'EcoCampus Smart Waste',
  description: 'A Smart Waste Management Web Application to promote sustainable practices on campus.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50" suppressHydrationWarning>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
