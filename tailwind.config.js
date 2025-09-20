// tailwind.config.js
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      keyframes: {
        "display-text": {
          "0%, 100%": { opacity: "0", transform: "translateY(-10px)" },
          "5%, 25%": { opacity: "1", transform: "translateY(0)" },
          "26%, 99%": { opacity: "0", transform: "translateY(10px)" },
        },
        "ring-spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fill-text": {
          "0%": { width: "0%" },
          "70%, 90%": { width: "100%" },
          "100%": { width: "0%" },
        },
      },
      animation: {
        "display-text": "display-text 8s steps(1, start) infinite",
        "ring-spin-slow": "ring-spin-slow 20s linear infinite",
        "fill-text": "fill-text 4s linear infinite",
      },
    },
  },
  plugins: [],
};
