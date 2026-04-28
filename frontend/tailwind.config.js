/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        app: "rgb(var(--color-app) / <alpha-value>)",
        panel: "rgb(var(--color-panel) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accentSoft: "rgb(var(--color-accent-soft) / <alpha-value>)",
        sky: "rgb(var(--color-sky) / <alpha-value>)",
        mint: "rgb(var(--color-mint) / <alpha-value>)",
        sun: "rgb(var(--color-sun) / <alpha-value>)",
        rose: "rgb(var(--color-rose) / <alpha-value>)",
      },
      boxShadow: {
        glass: "0 24px 60px rgba(184, 151, 111, 0.12)",
      },
      fontFamily: {
        display: ["Times New Roman", "Times", "serif"],
        body: ["Times New Roman", "Times", "serif"],
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(255, 122, 89, 0.18), transparent 34%), radial-gradient(circle at bottom right, rgba(91, 124, 255, 0.16), transparent 28%), radial-gradient(circle at top right, rgba(246, 185, 76, 0.18), transparent 20%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.4s ease-out forwards",
      },
    },
  },
  plugins: [],
};
