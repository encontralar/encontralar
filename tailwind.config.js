/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Azul Confiança - Primária
        confianca: {
          DEFAULT: "#0F294A",
          50: "#F0F4FF",
          100: "#E0E9FE",
          200: "#CCD8FB",
          300: "#AAC4F8",
          400: "#87B0F4",
          500: "#649CF1",
          600: "#4188EE",
          700: "#1E3A8A",
          800: "#1E3A8A",
          900: "#0F294A",
          950: "#08142A",
        },
        // Vermelho Coral - Ação/Destaque
        coral: {
          DEFAULT: "#E63946",
          50: "#FEF1F2",
          100: "#FEE0E2",
          200: "#FEC0C2",
          300: "#FE8B8B",
          400: "#FB6A6A",
          500: "#FA4848",
          600: "#E63946",
          700: "#D02934",
          800: "#B9232D",
          900: "#A21D27",
          950: "#740D14",
        },
        // Azul Elétrico - Apoio Tech
        azul: {
          DEFAULT: "#2563EB",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#172554",
        },
        // Semânticas
        verde: "#10B981",
        verdeClaro: "#D1FAE5",
        verdeEscuro: "#047857",
        amber: "#F59E0B",
        vermelho: "#DC2626",
        // Neutros
        branco: "#FAFAFA",
        nevoa: "#F1F5F9",
        borda: "#E2E8F0",
        grafite: "#0F172A",
        grafiteEscuro: "#020617",
        ardosia: "#64748B",
      },
      fontFamily: {
        sans: ["Hanken Grotesk", "-apple-system", "Segoe UI", "sans-serif"],
        heading: ["Manrope", "sans-serif"],
        marca: ["Playfair Display", "Georgia", "serif"],
      },
      borderRadius: {
        pill: "999px",
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
    },
  },
  plugins: [],
};
