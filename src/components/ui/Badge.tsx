import { ReactNode } from "react";

type Variant = "red" | "yellow" | "green" | "blue" | "gray";

const variants: Record<Variant, string> = {
  red: "bg-red-500/15 text-red-400 border border-red-500/30",
  yellow: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
  green: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  blue: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  gray: "bg-neutral-700/50 text-neutral-400 border border-neutral-600/30",
};

export function Badge({
  children,
  variant = "gray",
}: {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
