const plugin = require('tailwindcss/plugin');

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Đảm bảo quét hết các file trong dự án của bạn
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./constants/**/*.{js,jsx,ts,tsx}", "./app/global.css"],
  presets: [require("nativewind/preset")],
  theme: {
    extend:{
      colors:{
        primary: "#030014",
        secondary: "#151312",
        text:"#9CA4AB",
        secondaryText: "#D6C7FF",
      }
    }
  },
  plugins: [
   
  ], 
};