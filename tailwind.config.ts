import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: "#FDFCF0",
                brown: {
                    50: "#efebe9",
                    100: "#d7ccc8",
                    200: "#bcaaa4",
                    300: "#a1887f",
                    400: "#8d6e63",
                    500: "#795548",
                    600: "#6d4c41",
                    700: "#5d4037",
                    800: "#4e342e",
                    900: "#3e2723",
                },
                wood: "#8D6E63",
                swedish: "#4A90E2",
            },
            fontFamily: {
                retro: ["Space Grotesk", "sans-serif"],
                serif: ["Playfair Display", "serif"],
            },
        },
    },
    plugins: [],
};
export default config;
