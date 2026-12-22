import Link from "next/link";
import { ArrowRightIcon } from "@/components/svg/ArrowRightIcon";

interface GlowButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  arrow?: boolean;
}

export function GlowButton({ href, children, variant = "primary", arrow = false }: GlowButtonProps) {
  return (
    <Link href={href} className={`glow-btn${variant === "outline" ? " outline" : ""}`}>
      {children}
      {arrow && <ArrowRightIcon />}
    </Link>
  );
}
