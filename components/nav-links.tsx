"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** `narrow: false` hides the item on very small screens (under 400px). */
export type NavItem = { href: string; label: string; narrow?: boolean };

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center text-[13px] text-muted min-[400px]:text-sm sm:gap-2">
      {items.map((item) => {
        const active = item.href !== "/#contact" && pathname.startsWith(item.href.replace(/\/$/, ""));
        return (
          <li key={item.href} className={item.narrow === false ? "hidden min-[400px]:block" : undefined}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-1.5 py-2 transition-colors min-[400px]:px-2 hover:text-foreground sm:px-3 ${active ? "text-foreground" : ""}`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
