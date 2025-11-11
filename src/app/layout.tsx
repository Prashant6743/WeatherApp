import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { TemperatureUnitProvider } from '@/context/TemperatureUnitContext';

export const metadata: Metadata = {
  title: 'WeatherWise',
  description: 'Your friendly weather forecast app.',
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
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <TemperatureUnitProvider>
          {children}
        </TemperatureUnitProvider>
        <Toaster />
      </body>
    </html>
  );
}
