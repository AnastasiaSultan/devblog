'use client';

import { useActionState } from 'react';
import { loginAction } from '@/lib/actions/authActions';
import Link from 'next/link';

export default function LoginPage() {
    const [state, formAction, isPending] = useActionState(loginAction, { error: null });

    return (
        <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-xl shadow-sm border border-gray-100">
            <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">Вход в Dev-Blog</h1>

            <form action={formAction} className="space-y-5">
                {/* Отображение ошибки от Server Action */}
                {state?.error && (
                    <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-200 flex items-center gap-2">
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        {state.error}
                    </div>
                )}

                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Имя пользователя
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        required
                        autoComplete="username"
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        placeholder="admin"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Пароль
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                        autoComplete="current-password"
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        placeholder="••••••••"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center font-medium"
                >
                    {isPending ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Вход...
                        </>
                    ) : (
                        'Войти'
                    )}
                </button>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Тестовые данные</p>
                <div className="text-sm text-gray-700 space-y-1">
                    <p>Логин: <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-gray-200">admin</span></p>
                    <p>Пароль: <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-gray-200">password123</span></p>
                </div>
            </div>

            <div className="mt-6 text-center">
                <Link href="/" className="text-blue-600 hover:text-blue-800 text-sm font-medium transition">
                    ← Вернуться на главную
                </Link>
            </div>
        </div>
    );
}