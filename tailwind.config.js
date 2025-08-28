/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", 
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Page colors
        backgroundWhite: "#ffffff",    // main background
        foregroundGray: "#374151",     // general text
        softWhite: "#e2e8f0",

        // Component-specific colors
        cardMint: "#f0fdf4",
        cardTextGray: "#374151",

        popoverWhite: "#ffffff",
        popoverTextGray: "#374151", //#FAFEFB

        primaryGreen: "#15803D",
        primaryWhite: "#ffffff",

        secondaryLime: "#84cc16",
        secondaryGray: "#374151",
        secondaryLightGray: "#6B7280",

        mutedMint: "#f0fdf4",
        mutedDarkGray: "#374151",
        mutedLightGray: "#CBD5E0",

        destructiveRed: "#dc2626",
        destructiveWhite: "#ffffff",

        // Borders & inputs
        borderDefault: "#e5e7eb",
        inputDefault: "#f0fdf4",
        ringDefault: "rgba(20, 184, 166, 0.5)",

        // Charts
        chart1: "#15803d",
        chart2: "#84cc16",
        chart3: "#dc2626",
        chart4: "#f59e0b",
        chart5: "#4b5563",

        // Sidebar
        sidebarDefault: "#f0fdf4",
        sidebarForeground: "#374151",
        sidebarPrimary: "#15803d",
        sidebarPrimaryForeground: "#ffffff",
        sidebarAccent: "#84cc16",
        sidebarAccentForeground: "#ffffff",
        sidebarBorder: "#e5e7eb",
        sidebarRing: "rgba(20, 184, 166, 0.5)",
      },
    },
  },
  plugins: [],
}

