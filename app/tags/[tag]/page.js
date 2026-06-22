import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getPostsByTag } from '@/lib/db';
import { formatDate } from '@/lib/utils';

// Генерация метаданных для SEO
export async function generateMetadata({ params }) {
    const { tag } = await params;
    return {
        title: `Статьи с тегом #${tag} | Dev-Blog`,
        description: `Все технические статьи с тегом ${tag} на платформе Dev-Blog.`,
    };
}

export default async function TagPage({ params }) {
    const { tag } = await params;
    const posts = await getPostsByTag(tag);

    // Если постов с таким тегом нет, показываем 404
    if (posts.length === 0) {
        notFound();
    }

    return (
        <div className="max-w-6xl mx-auto">

            <nav className="mb-6 text-sm text-gray-500">
                <Link href="/" className="hover:text-blue-600 transition">
                    Главная
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-700">Тег: #{tag}</span>
            </nav>

            {/* Заголовок */}
            <div className="mb-8 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                    </svg>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Статьи с тегом: <span className="text-blue-600">#{tag}</span>
                    </h1>
                </div>
                <p className="text-gray-600">
                    Найдено статей: <span className="font-semibold text-gray-900">{posts.length}</span>
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 mt-3 text-sm text-blue-600 hover:text-blue-800 transition"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                    </svg>
                    Вернуться ко всем статьям
                </Link>
            </div>

            {/* Сетка постов */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <article
                        key={post.id}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                    >
                        <div className="p-6 flex flex-col flex-grow">
                            {/* Теги */}
                            <div className="flex flex-wrap gap-2 mb-3">
                                {post.tags.map((t) => (
                                    <Link
                                        key={t}
                                        href={`/?tag=${t}`}
                                        className={`text-xs font-semibold px-2.5 py-1 rounded-full transition ${
                                            t === tag
                                                ? 'bg-blue-600 text-white'
                                                : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                                        }`}
                                    >
                                        #{t}
                                    </Link>
                                ))}
                            </div>

                            {/* Заголовок */}
                            <Link href={`/posts/${post.slug}`} className="block group mb-3">
                                <h2 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>

                            {/* Превью текста */}
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
                                {post.excerpt}
                            </p>

                            {/* Метаданные */}
                            <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-4 mt-auto">
                                <div className="flex items-center gap-2.5">
                                    <div className="relative w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 ring-2 ring-white">
                                        <Image
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`}
                                            alt={`Аватар ${post.author}`}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="font-medium text-gray-700 truncate max-w-[100px]">
                    {post.author}
                  </span>
                                </div>
                                <time dateTime={post.date} className="whitespace-nowrap text-xs">
                                    {formatDate(post.date)}
                                </time>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}