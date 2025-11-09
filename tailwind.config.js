/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}", // look for Tailwind classes in src
    ],
    theme: {
        extend: {
            fontFamily: {
                OldStandard: ['OldStandard','sans-serif' ],
            }
        },
    },
    plugins: [],
}
