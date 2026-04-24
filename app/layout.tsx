import { Bebas_Neue, Nunito } from 'next/font/google';
import './globals.css';

const heading = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-heading' });
const body = Nunito({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'City De Fitness Int\'l | Strength Meets Precision',
  description: 'Uyo\'s elite fitness destination specializing in high-performance training and martial arts.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}