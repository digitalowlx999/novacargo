/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0A1628", // Deep Navy
                secondary: "#C9A84C", // Rich Gold
                accent: "#1E6FD9", // Electric Blue
                background: "#06101E", // Near-black
                surface: "#111E33", // Dark card
                "text-primary": "#F0F4FF",
                "text-muted": "#8A9BC4",
                border: "#1E3050",
            },
        },
    },
    plugins: [],
}
