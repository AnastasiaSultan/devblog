'use client';

import Image from 'next/image';
import { formatDate } from '@/lib/utils';

export default function CommentSection({ comments, postId }) {
    return (
        <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                </svg>
                Комментарии ({comments.length})
            </h2>

            {comments.length === 0 ? (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-100">
                    <p className="text-gray-500">Пока нет комментариев. Будьте первым!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {comments.map((comment) => (
                        <div key={comment.id} className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="relative w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                                    <Image
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.author}`}
                                        alt={`Аватар ${comment.author}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="font-semibold text-gray-900">{comment.author}</h4>
                                        <time dateTime={comment.date} className="text-xs text-gray-500">
                                            {formatDate(comment.date)}
                                        </time>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">{comment.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Здесь позже будет форма добавления комментария */}
        </section>
    );
}