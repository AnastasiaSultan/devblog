import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostBySlug } from '@/lib/db';
import { formatDate } from '@/lib/utils';
import CommentSection from '@/components/CommentSection';

export default async function PostPage({ params }) {

    const { slug } = await params;
    const post = await getPostBySlug(slug);


    if (!post) {
        notFound();
    }

    return (
        <article className="max-w-4xl mx-auto">

            <nav className="mb-6 text-sm text-gray-500">
                <Link href="/" className="hover:text-blue-600 transition">
                    Главная
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-700">{post.title}</span>
            </nav>

            {/* Заголовок и метаданные */}
            <header className="mb-8 pb-6 border-b border-gray-200">
                <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                    {post.title}
                </h1>

                {/* Метаданные: автор, дата, время чтения */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <div className="relative w-10 h-10 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white">
                            <Image
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`}
                                alt={`Аватар ${post.author}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">{post.author}</p>
                            <time dateTime={post.date} className="text-xs text-gray-500">
                                {formatDate(post.date)}
                            </time>
                        </div>
                    </div>

                    <div className="flex items-center gap-1 text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        <span>{post.readTime} мин чтения</span>
                    </div>
                </div>

                {/* Теги */}
                <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.map((tag) => (
                        <Link
                            key={tag}
                            href={`/?tag=${tag}`}
                            className="text-sm font-medium px-3 py-1 bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>
            </header>

            {/* Контент статьи с парсингом Markdown */}
            <div className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {post.content}
                </ReactMarkdown>
            </div>

            {/* Секция комментариев */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <CommentSection comments={post.comments} postId={post.id} />
            </div>
        </article>
    );
}