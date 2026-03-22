/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1", // Indigo
        secondary: "#64748b", // Slate
        background: "#fdfdfd", // Off-White
        surface: "#ffffff", // Pure White
        border: "#f1f5f9",
        accent: "#f43f5e", // Rose
        success: "#10b981", // Emerald
        warning: "#f59e0b", // Amber
        info: "#3b82f6", // Blue
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.03)',
        'modern': '0 10px 30px -5px rgba(0, 0, 0, 0.05), 0 5px 15px -5px rgba(0, 0, 0, 0.03)',
        'premium': '0 20px 40px -10px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      }
    },
  },
  plugins: [],
}

