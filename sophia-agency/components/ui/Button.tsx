"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "subtle";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 font-medium tracking-tight whitespace-nowrap rounded-full transition-[transform,background,border,box-shadow,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40";

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-xs",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-7 text-sm",
};

const variants: Record<Variant, string> = {
  primary: [
    "bg-gold text-obsidian",
    "shadow-[0_0_0_1px_rgba(201,169,97,0.35),0_8px_32px_-8px_rgba(232,201,119,0.4)]",
    "hover:bg-gold-glow hover:shadow-[0_0_0_1px_rgba(232,201,119,0.5),0_12px_40px_-8px_rgba(232,201,119,0.55)]",
  ].join(" "),
  ghost: [
    "bg-transparent text-ink-primary border border-hairline",
    "hover:bg-[rgba(255,255,255,0.04)] hover:border-hairline-strong",
  ].join(" "),
  subtle: [
    "bg-elevated text-ink-primary border border-hairline",
    "hover:bg-raised hover:border-hairline-strong",
  ].join(" "),
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "lg", className, children, ...rest }, ref) => (
    <button
      ref={ref}
      className={cn(base, sizes[size], variants[variant], className)}
      {...rest}
    >
      {children}
    </button>
  ),
);
Button.displayName = "Button";

type LinkButtonProps = CommonProps & {
  href: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;

export function LinkButton({
  variant = "primary",
  size = "lg",
  className,
  href,
  children,
  ...rest
}: LinkButtonProps) {
  const isExternal = /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, sizes[size], variants[variant], className)}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={cn(base, sizes[size], variants[variant], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}
