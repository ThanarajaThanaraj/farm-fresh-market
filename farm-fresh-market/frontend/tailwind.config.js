/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  "#f2f7f2",
          100: "#dfebdd",
          200: "#bcd7b9",
          300: "#8fbb8b",
          400: "#619b5e",
          500: "#437d42",
          600: "#336234",
          700: "#2a4f2c",
          800: "#1f3d21", // primary deep forest green
          900: "#152b17",
        },
        wheat: {
          100: "#faf1d9",
          200: "#f3dfa8",
          300: "#eaca77",
          400: "#dfae4c", // harvest gold accent
          500: "#c8922f",
          600: "#a37424",
        },
        bark: "#2b2420", // near-black warm text color
        cream: "#faf7ef", // natural background
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "leaf-texture":
          "radial-gradient(circle at 20% 20%, rgba(67,125,66,0.08) 0%, transparent 45%), radial-gradient(circle at 80% 60%, rgba(223,174,76,0.10) 0%, transparent 40%)",
      },
      boxShadow: {
        card: "0 2px 10px rgba(31, 61, 33, 0.08)",
        "card-hover": "0 10px 24px rgba(31, 61, 33, 0.16)",
      },
      borderRadius: {
        organic: "1.25rem 1.75rem 1.25rem 1.75rem",
      },
    },
  },
  plugins: [],
};
