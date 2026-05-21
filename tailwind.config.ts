import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: "hsl(var(--card))",
        "card-foreground": "hsl(var(--card-foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        accent: "hsl(var(--accent))",
        "accent-foreground": "hsl(var(--accent-foreground))",
        atlas: {
          DEFAULT: "#4F46E5",
          soft: "#EEF2FF",
          ring: "#C7D2FE",
        },
        synth: {
          DEFAULT: "#059669",
          soft: "#ECFDF5",
          ring: "#A7F3D0",
        },
        maven: {
          DEFAULT: "#D97706",
          soft: "#FFFBEB",
          ring: "#FDE68A",
        },
        success: "#10B981",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.04)",
        card: "0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px -2px rgba(15, 23, 42, 0.04)",
        glow: "0 0 0 4px rgba(79, 70, 229, 0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "ring-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(79, 70, 229, 0.35)" },
          "50%": { boxShadow: "0 0 0 6px rgba(79, 70, 229, 0)" },
        },
        "ring-pulse-synth": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(5, 150, 105, 0.35)" },
          "50%": { boxShadow: "0 0 0 6px rgba(5, 150, 105, 0)" },
        },
        "ring-pulse-maven": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(217, 119, 6, 0.35)" },
          "50%": { boxShadow: "0 0 0 6px rgba(217, 119, 6, 0)" },
        },
        "dash-flow": {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-12" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fade-in 0.4s ease both",
        shimmer: "shimmer 2.4s linear infinite",
        "ring-pulse": "ring-pulse 2.4s ease-in-out infinite",
        "ring-pulse-synth": "ring-pulse-synth 2.4s ease-in-out infinite",
        "ring-pulse-maven": "ring-pulse-maven 2.4s ease-in-out infinite",
        "dash-flow": "dash-flow 1.2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
