import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', fullWidth = false, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none rounded-xl font-semibold';

  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-noite text-white hover:bg-acai-700 shadow-sm',
    secondary: 'bg-acai-600 text-white hover:bg-acai-700 shadow-sm',
    gold: 'bg-ouro-400 text-noite hover:bg-ouro-500 shadow-sm',
    outline: 'border border-acai-200 text-acai-800 hover:bg-acai-50',
    ghost: 'text-cinza hover:bg-acai-50 hover:text-acai-800',
  };

  const sizes: Record<'sm' | 'md' | 'lg', string> = {
    sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
    md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-base rounded-xl gap-2.5',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''}`}
      {...props}
    >
      {children}
    </button>
  );
}
