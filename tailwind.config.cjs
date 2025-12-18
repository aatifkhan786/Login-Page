// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  // Yahan path dobara check karein, agar aapki source files src/ folder mein hain
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Yeh path 100% sahi hona chahiye
  ],
  theme: {
    extend: {
      // Agar yeh colors define nahi hain, toh rich design classes fail ho jayengi
      colors: {
        'rich-purple': '#4c0570',
        'rich-indigo': '#5B21B6',
        'rich-cyan': '#06B6D4',
      },
      // Ensure custom animations are defined if used
      animation: { 
        'float-slow': 'float 15s ease-in-out infinite', 
      },
      keyframes: { /* ... float keyframes ... */ }
    },
  },
  plugins: [],
}
