import type { Config } from "tailwindcss"
import shadcnConfig from "shadcn/ui/tailwind.config" // Ensure this path is correct for your project structure

const config: Config = {
  darkMode: ["class"],
  content: [
    // Ensure all paths that use Tailwind classes are included
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
    ...(shadcnConfig.content || []), // Merge content arrays
  ],
  theme: {
    ...shadcnConfig.theme, // Spread shadcn's theme
    container: {
      // Your container overrides
      center: true,
      padding: "1.5rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },
    extend: {
      ...shadcnConfig.theme?.extend, // Spread shadcn's theme.extend
      colors: {
        // Your custom colors override/extend shadcn's
        ...shadcnConfig.theme?.extend?.colors,
        "printibay-orange": "#FF5C00",
        "printibay-charcoal": "#333333",
        "printibay-gray-soft": "#F5F5F5",
        "printibay-gray-medium": "#E0E0E0",
        "printibay-gray-dark": "#A0A0A0",
        "printibay-white": "#FFFFFF",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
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
        // This is where Tailwind should generate .font-body, .font-heading, etc.
        body: ["var(--font-dmsans)", "sans-serif"],
        heading: ["var(--font-pilu)", "var(--font-dmsans)", "sans-serif"],
        "dmsans-mono": ["var(--font-dmsans-mono)", "monospace"],
        sans: ["var(--font-dmsans)", "ui-sans-serif", "system-ui", "sans-serif"], // Ensure default sans uses DM Sans
      },
      keyframes: {
        ...shadcnConfig.theme?.extend?.keyframes, // Merge keyframes
        float: { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-8px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        ...shadcnConfig.theme?.extend?.animation, // Merge animations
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
      },
      backgroundSize: {
        "200%": "200% 100%",
      },
      spacing: {
        "96": "24rem",
        "128": "32rem",
      },
    },
  },
  plugins: [
    ...(shadcnConfig.plugins || []), // Spread shadcn's plugins
    require("tailwindcss-animate"), // Often part of shadcn
    require("@tailwindcss/typography"),
  ],
}

export default config
