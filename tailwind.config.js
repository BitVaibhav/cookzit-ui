/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#000000', // Black
                    hover: '#171717', // Neutral 900
                    foreground: '#FFFFFF',
                },
                secondary: {
                    DEFAULT: '#1F2937', // Gray 800
                    foreground: '#FFFFFF',
                },
                accent: {
                    DEFAULT: '#D1D5DB', // Gray 300
                    foreground: '#1F2937',
                },
                background: {
                    DEFAULT: '#FFFFFF',
                    subtle: '#F9FAFB', // Gray 50
                }
            },
            fontFamily: {
                sans: ['Quicksand', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
