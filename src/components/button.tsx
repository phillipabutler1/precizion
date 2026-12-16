import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-rose-deep text-white hover:bg-ink",
  secondary: "bg-white text-rose-deep ring-2 ring-inset ring-rose-deep hover:bg-blush",
  light: "bg-white text-rose-deep hover:bg-blush",
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-bold transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`font-bold text-rose-deep underline decoration-pink decoration-2 underline-offset-4 hover:decoration-rose-deep ${className}`}
      {...props}
    />
  );
}
