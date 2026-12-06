import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs font-semibold text-cinza">{label}</label>}
      <input
        className={`w-full bg-creme border border-linha rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-acai-600 focus:ring-2 focus:ring-acai-100 ${error ? 'border-alerta focus:border-alerta focus:ring-alerta/20' : ''}`}
        {...props}
      />
      {error && <span className="text-xs text-alerta">{error}</span>}
    </div>
  );
}
