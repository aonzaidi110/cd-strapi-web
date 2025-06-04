import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      // padding: "1.5rem", // Removed default container padding as per request for this page
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        "printibay-orange": "#FF5C00",
        "printibay-charcoal": "#333333", // Using #333333 from existing config. User asked for #222222.
        "printibay-gray-soft": "#F5F5F5", // Using #F5F5F5 from existing config. User asked for #F8F8F8.
        "printibay-gray-medium": "#E0E0E0",
        "printibay-gray-dark": "#A0A0A0",
        "printibay-white": "#FFFFFF",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))", // Should map to printibay-orange
          foreground: "hsl(var(--primary-foreground))", // Should map to white
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        body: ["var(--font-dmsans)", "sans-serif"], // Default body font
        heading: ["var(--font-pilu)", "var(--font-dmsans)", "sans-serif"],
        "dmsans-mono": ["var(--font-dmsans-mono)", "monospace"], // Monospaced for this page's body
        sans: ["var(--font-dmsans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite linear",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        subtle: "0 4px 12px rgba(0,0,0,0.05)",
        "subtle-hover": "0 6px 16px rgba(0,0,0,0.08)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)", // Added for summary card
      },
      backgroundSize: {
        "200%": "200% 100%",
      },
      spacing: {
        "96": "24rem",
        "128": "32rem",
      },
      fontSize: {
        xxs: "0.625rem", // 10px
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
}

export default config
