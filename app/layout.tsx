import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Connect IT Support Assistant',
  description:
    'An AI-powered IT troubleshooting assistant built with TensorPass AI Connect.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
