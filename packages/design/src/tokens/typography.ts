// Tokens de tipografia
export const fontFamilies = {
  sans: 'Hanken Grotesk, -apple-system, Segoe UI, sans-serif',
  heading: 'Manrope, sans-serif',
  marca: 'Playfair Display, Georgia, serif',
} as const;

export const fontSizes = {
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  base: '1rem',     // 16px
  lg: '1.125rem',   // 18px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem',// 30px
  '4xl': '2.25rem', // 36px
} as const;

export const fontWeights = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  black: 900,
} as const;
