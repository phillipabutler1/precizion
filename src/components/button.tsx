import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-rose-deep text-white hover:bg-ink hover:shadow-[0_10px_24px_-10px_rgba(194,54,109,0.7)]",
  secondary: "bg-white text-rose-deep ring-2 ring-inset ring-rose-deep hover:bg-blush hover:shadow-[0_10px_24px_-12px_rgba(59,34,48,0.35)]",
  light: "bg-white text-rose-deep hover:bg-blush hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)]",
};

// Lift on hover (pointer devices only), squash on press. 150ms keeps it snappy.
const motion =
  "transition-[transform,background-color,box-shadow,color] duration-150 ease-out [@media(hover:hover)]:hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]";

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-bold ${motion} ${styles[variant]} ${className}`}
      {...props}
    />
  );
}

export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`font-bold text-rose-deep underline decoration-pink decoration-2 underline-offset-4 transition-[text-decoration-color,text-underline-offset] duration-150 hover:decoration-rose-deep hover:underline-offset-[6px] ${className}`}
      {...props}
    />
  );
}
