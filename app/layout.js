import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata = {
    title: 'Dev-Blog | Платформа для технических статей',
    description: 'Публикуйте технические статьи, управляйте тегами и общайтесь в комментариях.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
        <body className={`${inter.className} flex flex-col min-h-screen bg-gray-50 text-gray-900`}>
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    );
}