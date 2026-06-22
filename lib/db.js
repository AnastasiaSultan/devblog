// Временно читаем из JSON. В будущем здесь будет import { prisma } from '@/lib/prisma'
import postsData from '../data/posts.json';

/**
 * Получить все посты (используется в Dashboard для автора)
 */
export async function getAllPosts() {
    // Имитация асинхронного запроса к БД
    return postsData;
}

/**
 * Получить только опубликованные посты (для публичной части)
 */
export async function getPublishedPosts() {
    return postsData.filter((post) => post.status === 'published');
}

/**
 * Получить пост по его slug
 * @param {string} slug - Уникальный идентификатор поста в URL
 */
export async function getPostBySlug(slug) {
    return postsData.find((post) => post.slug === slug);
}

/**
 * Получить опубликованные посты, отфильтрованные по тегу
 * @param {string} tag - Название тега
 */
export async function getPostsByTag(tag) {
    return postsData.filter(
        (post) => post.status === 'published' && post.tags.includes(tag)
    );
}