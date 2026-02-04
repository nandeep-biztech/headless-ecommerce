import type { Config } from "tailwindcss";
import { tailwindSafelist } from "./tailwind-safelist.ts";

const config: Config = {
  presets: [
    {
      content: [
        "./src/headless-artist-marketplace/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./node_modules/headless-ui-components/dist/**/*.{js,ts,jsx,tsx}",
        "./node_modules/headless-canvas-resize/src/**/*.{js,ts,jsx,tsx}",
        "./node_modules/headless-rfq/dist/**/*.{js,ts,jsx,tsx}",
        "./node_modules/headless-form-based/dist/**/*.{js,ts,jsx,tsx}",
        "./node_modules/headless-printing-method/dist/**/*.{js,ts,jsx,tsx}",
        "./node_modules/headless-artist-marketplace/dist/**/*.{js,ts,jsx,tsx}",
      ],
      safelist: tailwindSafelist,
      theme: {
        extend: {},
      },
      plugins: [],
    },
  ],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/headless-artist-marketplace/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/headless-ui-components/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/headless-canvas-resize/src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/headless-rfq/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/headless-form-based/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/headless-printing-method/dist/**/*.{js,ts,jsx,tsx}",
    "./node_modules/headless-artist-marketplace/dist/**/*.{js,ts,jsx,tsx}",
  ],
  exclude: ["node_modules"],
  theme: {
    extend: {
      colors: {
        primary: "#ff5b23",
        "primary-light": "#FFBB93",
        error: "#FF0B45",
        lightgray: "#6B7280",
        graybg: "#EFEFEF",
        lightbg: "#F1F2F7",
      },
      fontFamily: {
        custom: ["DM Sans", "sans-serif"],
      },
      fontSize: {},
      screens: {
        "1400": "1400px",
        "3xl": "1600px",
        "4xl": "1920px",
      },
      lineHeight: {
        "12": "3rem",
      },
      keyframes: {
        fadeInDown: {
          "0%": {
            opacity: "0",
            transform: "translate3d(0, -100%, 0)",
          },
          "100%": {
            opacity: "1",
            transform: "translate3d(0, 0, 0)",
          },
        },
        slideDown: {
          from: { height: "0px" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        slideUp: {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0px" },
        },
        loading: {
          "100%": { transform: "translateX(100%)" },
        },
        overlayShow: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        contentShow: {
          from: {
            opacity: "0",
            transform: "translate(-50%, -48%) scale(0.96)",
          },
          to: { opacity: "1", transform: "translate(-50%, -50%) scale(1)" },
        },
      },
      animation: {
        slideDown: "slideDown 300ms ease-in",
        slideUp: "slideUp 300ms ease-in",
        overlayShow: "overlayShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
        contentShow: "contentShow 150ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
