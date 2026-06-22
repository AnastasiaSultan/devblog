import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-dev-blog-key-2026');

export async function middleware(request) {
    const { pathname } = request.nextUrl;

    // Проверяем, что путь начинается с /dashboard
    if (pathname.startsWith('/dashboard')) {
        const token = request.cookies.get('auth_token')?.value;

        if (!token) {
            // Если токена нет, редиректим на логин с сохранением исходного URL
            const url = new URL('/login', request.url);
            url.searchParams.set('callbackUrl', pathname);
            return NextResponse.redirect(url);
        }

        try {
            // Проверяем валидность токена
            await jwtVerify(token, SECRET_KEY);
            // Если токен валиден, пропускаем дальше
            return NextResponse.next();
        } catch (error) {
            // Если токен протух или невалиден, очищаем куку и редиректим на логин
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete('auth_token');
            return response;
        }
    }

    return NextResponse.next();
}

// Указываем, для каких путей должен выполняться middleware
export const config = {
    matcher: ['/dashboard/:path*'],
};