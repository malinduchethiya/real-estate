/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#006AFF",
          50: "#EFF5FF",
          100: "#DBE9FF",
          200: "#BED6FF",
          300: "#90BBFF",
          400: "#5A96FF",
          500: "#006AFF",
          600: "#0058D6",
          700: "#0046A8",
          800: "#063B86",
          900: "#0C336E",
        },
        ink: {
          DEFAULT: "#1B1F23",
          soft: "#3A4149",
          muted: "#6B7280",
          faint: "#9AA3AD",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          tint: "#F5F8FF",
          warm: "#FAF9F6",
        },
        brass: "#B8925A",
        line: "#E7ECF3",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
        "3xl": "28px",
      },
      boxShadow: {
        soft: "0 6px 24px -8px rgba(27, 31, 35, 0.12)",
        float: "0 12px 40px -12px rgba(27, 31, 35, 0.18)",
        card: "0 2px 10px rgba(27, 31, 35, 0.06)",
      },
      letterSpacing: {
        tightest: "-0.02em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "heart-pop": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.35)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease both",
        shimmer: "shimmer 1.5s infinite",
        "heart-pop": "heart-pop 0.35s ease",
      },
      maxWidth: {
        screen: "1280px",
      },
    },
  },
  plugins: [],
};

module.exports = config;
