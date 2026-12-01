//src/ui/Title.tsx

import type { ReactNode } from "react";

interface TitleProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function Title({
  children,
  as: Tag = "h2",
  className = "",
}: TitleProps) {
  const sizes = {
    h1: "text-3xl font-extrabold tracking-tight",
    h2: "text-2xl font-bold",
    h3: "text-lg font-bold",
  };

  return (
    <Tag className={`${sizes[Tag]} text-[var(--text)] ${className}`}>
      {children}
    </Tag>
  );
}