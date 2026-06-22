import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import usersData from '../data/users.json';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-dev-blog-key-2026');
const TOKEN_EXPIRATION = '7d';

// Получить текущего пользователя из токена в cookies (для Server Components)
export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, SECRET_KEY);
        return payload;
    } catch (error) {
        return null;
    }
}

// Проверка логина и пароля
export async function authenticateUser(username, password) {
    const user = usersData.find((u) => u.username === username);

    if (!user) {
        throw new Error('Пользователь не найден');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
        throw new Error('Неверный пароль');
    }

    // Создаем JWT токен
    const token = await new SignJWT({
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role
    })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime(TOKEN_EXPIRATION)
        .sign(SECRET_KEY);

    return token;
}

// Установка куки с токеном (используется в Server Actions)
export async function setAuthCookie(token) {
    const cookieStore = await cookies();
    cookieStore.set('auth_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 дней
        path: '/',
    });
}

// Удаление куки (используется в Server Actions или Route Handlers)
export async function removeAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete('auth_token');
}