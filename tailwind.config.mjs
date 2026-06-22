/** @type {import('tailwindcss').Config} */
export default {
    content: [
        // Указываем Tailwind, где искать классы в нашем проекте
        // "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            // Здесь в будущем можно будет добавлять кастомные цвета, шрифты и т.д.
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
        },
    },
    plugins: [],
}