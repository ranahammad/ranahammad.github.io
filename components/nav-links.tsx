"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string };

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1 text-sm text-muted sm:gap-2">
      {items.map((item) => {
        const active = item.href !== "/#contact" && pathname.startsWith(item.href.replace(/\/$/, ""));
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-2 py-2 transition-colors hover:text-foreground sm:px-3 ${active ? "text-foreground" : ""}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
