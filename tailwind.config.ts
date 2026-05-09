import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#864d61",
        secondary: "#356572",
        surface: "#f8f9fa",
        "surface-soft": "#ffffffb3",
        "text-main": "#191c1d",
        "text-muted": "#514347",
      },
      boxShadow: {
        soft: "0 20px 40px rgba(255, 183, 206, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
