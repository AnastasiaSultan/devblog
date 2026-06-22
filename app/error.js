'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
    useEffect(() => {
        console.error('Ошибка приложения:', error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-4">
            <h2 className="text-2xl font-bold text-red-600 mb-2">Что-то пошло не так!</h2>
            <p className="text-gray-600 mb-4">Не удалось загрузить данные.</p>
            <button
                onClick={() => reset()}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
                Попробовать снова
            </button>
        </div>
    );
}