'use server';

import { authenticateUser, setAuthCookie, removeAuthCookie } from '@/lib/auth';
import { redirect } from 'next/navigation';

/**
 * Действие для входа в систему
 * @param {Object} prevState - предыдущее состояние формы (для отображения ошибок)
 * @param {FormData} formData - данные из формы
 */
export async function loginAction(prevState, formData) {
    const username = formData.get('username');
    const password = formData.get('password');

    if (!username || !password) {
        return { error: 'Пожалуйста, заполните все поля' };
    }

    try {
        // Проверяем учетные данные и получаем токен
        const token = await authenticateUser(username, password);

        await setAuthCookie(token);

        redirect('/dashboard');
    } catch (error) {
        // Возвращаем ошибку клиенту для отображения в UI
        return { error: error.message || 'Ошибка авторизации' };
    }
}

/**
 * Действие для выхода из системы
 */
export async function logoutAction() {
    await removeAuthCookie();
    redirect('/');
}