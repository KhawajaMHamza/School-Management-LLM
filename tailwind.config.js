import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        "primary-light": "#818CF8",
        success: "#10B981",
        danger: "#EF4444",
        warning: "#F59E0B",
        bg: "#F8FAFC",
        card: "#FFFFFF",
        "text-primary": "#0F172A",
        "text-secondary": "#64748B",
      },
      boxShadow: {
        card: "0 10px 30px rgba(15, 23, 42, 0.12)",
        hover: "0 8px 22px rgba(79, 70, 229, 0.18)",
      },
      borderRadius: {
        "2xl": "1rem",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", ...defaultTheme.fontFamily.sans],
        heading: ["Cabinet Grotesk", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};