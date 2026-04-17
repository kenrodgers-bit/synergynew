import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        "muted-foreground": "hsl(var(--muted-foreground))",
        border: "hsl(var(--border))",
        brand: {
          DEFAULT: "hsl(var(--brand))",
          dark: "hsl(var(--brand-dark))",
          soft: "hsl(var(--brand-soft))",
          faint: "hsl(var(--brand-faint))",
        },
        mint: "#DCFCE7",
        offwhite: "#F8FAFC",
        coolgray: "#E5E7EB",
        charcoal: "#1E293B",
        deepdark: "#0F172A",
        accent: "hsl(var(--accent))",
        "accent-amber": "#F59E0B",
        "accent-red": "#EF4444",
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        danger: "hsl(var(--danger))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          strong: "hsl(var(--surface-strong))",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 28px 72px -34px rgba(15, 23, 42, 0.2)",
        card: "0 24px 56px -30px rgba(15, 23, 42, 0.18)",
        lift: "0 30px 80px -38px rgba(15, 23, 42, 0.22)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.45)",
      },
      backgroundImage: {
        "hero-orb":
          "radial-gradient(circle at 18% 20%, rgba(22, 163, 74, 0.48), transparent 28%), radial-gradient(circle at 78% 10%, rgba(14, 165, 233, 0.2), transparent 20%), radial-gradient(circle at 72% 18%, rgba(245, 158, 11, 0.22), transparent 14%), linear-gradient(135deg, #0f172a 0%, #14532d 42%, #16a34a 72%, #dcfce7 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
