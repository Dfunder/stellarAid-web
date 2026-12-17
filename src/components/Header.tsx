"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { siteRoutes } from "@/config/routes";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Application header shell.
 *
 * Renders the brand, the primary navigation from the shared route table, and
 * a slot for the wallet button. Responsive at 320px without horizontal
 * scrolling.
 */
export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-foreground/10 bg-background">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-6 py-4"
      >
        <Link
          href="/"
          className="text-base font-semibold text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          aria-label={`${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>

        <div className="flex flex-wrap items-center gap-5">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {siteRoutes.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    aria-current={pathname === link.href ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
