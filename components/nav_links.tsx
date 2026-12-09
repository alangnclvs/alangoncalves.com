"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./site_header.module.css";

const navItems = [
  { label: "Work", href: "/#work", page: "/" },
  { label: "CV", href: "/cv", page: "/cv" },
  { label: "Contact", href: "/#contact", page: null },
];

/** The menu items. The item of the page being viewed carries the underline (on the home, Work). */
export function NavLinks() {
  const pathname = usePathname();
  return navItems.map((item) => (
    <Link
      key={item.label}
      href={item.href}
      className={item.page === pathname ? `${styles.link} ${styles.active}` : styles.link}
      aria-current={item.page === pathname ? "page" : undefined}
    >
      {item.label}
    </Link>
  ));
}
