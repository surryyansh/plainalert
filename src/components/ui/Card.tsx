import { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-neutral-900 border border-neutral-800 rounded-xl ${className}`}
    >
      {children}
    </div>
  );
}
