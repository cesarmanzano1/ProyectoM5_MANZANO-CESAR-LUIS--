//src/ui/Button.tsx
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline" | "link";
type Color = "primary" | "secondary" | "danger";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  color?: Color;
  loading?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "solid" | "outline";
    href?: never;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant: "link";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  children,
  variant = "solid",
  color = "primary",
  loading = false,
  className = "",
  ...rest
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const solidColors: Record<Color, string> = {
    primary:
      "bg-[var(--primary)] text-[var(--primary-contrast)] hover:bg-[var(--primary-hover)]",
    secondary:
      "bg-[var(--secondary)] text-[var(--secondary-contrast)] hover:opacity-90",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  const outlineClasses =
    "border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:bg-[var(--surface)]";

  if (variant === "link") {
    const { href, target, rel, ...anchorProps } = rest as ButtonAsLink;
    const resolvedTarget = target ?? "_blank";
    return (
      <a
        href={href}
        target={resolvedTarget}
        rel={
          resolvedTarget === "_blank"
            ? rel ?? "noopener noreferrer"
            : rel
        }
        className={`${baseClasses} underline text-[var(--primary)] ${className}`}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { disabled, ...buttonProps } = rest as ButtonAsButton;
  const isDisabled = Boolean(disabled || loading);
  const variantClasses =
    variant === "outline" ? outlineClasses : solidColors[color];

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...buttonProps}
    >
      {loading ? "Cargando..." : children}
    </button>
  );
}