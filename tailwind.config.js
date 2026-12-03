/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sky: "#A9D6F5",
        steel: { DEFAULT: "#397FAF", dark: "#2E6A94" },
        ice: "#EAF4FB",
        mist: "#F7F9FC",
        slate: "#344454",
        line: "#D5E6F3",
      },
      fontFamily: { sans: ["Montserrat", "system-ui", "Segoe UI", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
