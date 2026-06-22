/**
 * Форматирует дату в читаемый вид на русском языке
 * @param {string} dateString - Дата в формате ISO (YYYY-MM-DD)
 * @returns {string} Отформатированная дата
 */
export function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

/**
 * Утилита для объединения классов Tailwind (подготовка на будущее)
 */
export function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}