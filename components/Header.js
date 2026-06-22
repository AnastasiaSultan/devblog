import Link from 'next/link';

export default function Header() {
    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition">
                    Dev-Blog
                </Link>
                <nav className="flex gap-6">
                    <Link href="/" className="text-gray-600 hover:text-blue-600 transition">
                        Статьи
                    </Link>
                    {/* Ссылка на дашборд появится после авторизации */}
                </nav>
            </div>
        </header>
    );
}