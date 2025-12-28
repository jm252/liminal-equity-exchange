import ThemeRegistry from '@/components/ThemeRegistry/ThemeRegistry';
import Providers from '@/lib/providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Liminal Equity Exchange',
  description: 'Private fund secondary transfer platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Providers>
          <ThemeRegistry>{children}</ThemeRegistry>
        </Providers>
      </body>
    </html>
  );
}
