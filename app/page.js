import Link from 'next/link';
import Image from 'next/image';
import { getPublishedPosts, getPostsByTag } from '@/lib/db';
import { formatDate } from '@/lib/utils';

export default async function HomePage({ searchParams }) {
    // В Next.js 15+ searchParams является промисом
    const params = await searchParams;
    const tagFilter = params?.tag;

    // Выбираем нужную функцию в зависимости от наличия фильтра в URL
    const posts = tagFilter
        ? await getPostsByTag(tagFilter)
        : await getPublishedPosts();

    return (
        <div className="space-y-8">
            {/* Заголовок и кнопка сброса фильтра */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-gray-900">
                    {tagFilter ? `Статьи с тегом: #${tagFilter}` : 'Последние публикации'}
                </h1>

                {tagFilter && (
                    <Link
                        href="/"
                        className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline transition flex items-center gap-1 w-fit"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                        Сбросить фильтр
                    </Link>
                )}
            </div>

            {/* Состояние "Ничего не найдено" */}
            {posts.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                    <p className="text-gray-500 text-lg font-medium">Статьи не найдены</p>
                    <p className="text-gray-400 text-sm mt-1">Попробуйте изменить параметры поиска или выберите другой тег.</p>
                </div>
            ) : (
                /* Сетка постов */
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            <div className="p-6 flex flex-col flex-grow">

                                {/* Теги */}
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {post.tags.map((tag) => (
                                        <Link
                                            key={tag}
                                            href={`/tags/${tag}`}
                                            className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition"
                                        >
                                            #{tag}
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

                                {/* Метаданные (Автор и Дата) */}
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
            )}
        </div>
    );
}