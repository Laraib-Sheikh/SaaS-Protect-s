import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <path
        d="M9 21.5c-1.9 0-3.5-1.5-3.5-3.4 0-1.7 1.2-3.1 2.9-3.4.5-2.9 3-5.1 6.1-5.1 2.6 0 4.8 1.6 5.7 3.9h.3c2.6 0 4.6 2 4.6 4.5s-2 4.5-4.6 4.5H9Z"
        className="fill-brand-foreground"
      />
    </svg>
  );
}

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 font-semibold text-lg", className)}>
      <LogoMark />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
