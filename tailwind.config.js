/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0A0A1A",
        primary: "#FF6B00",
        secondary: "#FFD700",
        textPrimary: "#FFFFFF",
        textSecondary: "#AAAACC",
        success: "#00FF88",
        error: "#FF4466",
        glass: "rgba(255, 255, 255, 0.05)",
      },
      fontFamily: {
        tamil: ['"Baloo Thambi 2"', "system-ui", "sans-serif"],
        heading: ['"Orbitron"', "sans-serif"],
        body: ['"DM Sans"', "sans-serif"],
      },
    },
  },
  plugins: [],
}
