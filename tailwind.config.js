/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        warmBg: "#F7F3EA",
        warmCard: "#FFFDF8",
        warmText: "#5B4636",
        warmPrimary: "#8B5E3C",
        warmAccent: "#C38B5F",
        warmSuccess: "#4F7A5B"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(139, 94, 60, 0.08)"
      },
      borderRadius: {
        warm: "16px"
      },
      transitionDuration: {
        250: "250ms"
      }
    }
  },
  plugins: []
};
