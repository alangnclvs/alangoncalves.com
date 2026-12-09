"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The star, linking home. Off the home it also shows the name, since the giant signature is only on the home. */
export function BrandLink({ className, nameClassName }: { className?: string; nameClassName?: string }) {
  const isHome = usePathname() === "/";
  return (
    <Link className={className} href="/" aria-label={isHome ? "Alan Gonçalves, home" : undefined}>
      <span className="star" aria-hidden="true" />
      {isHome ? null : <span className={nameClassName}>Alan Gonçalves</span>}
    </Link>
  );
}
