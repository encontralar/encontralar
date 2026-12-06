import React from "react";
import clsx from "clsx";

export type BadgeVariant = "coral" | "vermelho" | "confianca" | "azul" | "alerta" | "muted";

const variantes: Record<BadgeVariant, string> = {
  acai: "bg-acai-100 text-coral-700 border border-coral-200",
  ouro: "bg-coral-100 text-coral-700 border border-coral-300",
  noite: "bg-confianca-900 text-coral-400",
  mata: "bg-coral-100 text-coral-700 border border-[#B7E1CD]",
  alerta: "bg-[#FCE8E6] text-alerta border border-[#FAD2CF]",
  muted: "bg-creme text-cinza border border-linha",
};

export function Badge({
  variant = "coral",
  icon,
  className,
  children,
}: {
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold select-none whitespace-nowrap",
        variantes[variant],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}
