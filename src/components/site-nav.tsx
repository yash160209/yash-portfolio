"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./site-nav.module.css";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#journey"],
  ["Contact", "#contact"],
] as const;

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <nav className={styles.navShell} aria-label="Main navigation">
        <Link
          className={styles.brand}
          href="/"
          aria-label="Yash Developer home"
          onClick={() => setMenuOpen(false)}
        >
          <span className={styles.brandMark} aria-hidden="true">y.</span>
          <span>
            yash<span className={styles.brandMuted}>.dev</span>
          </span>
        </Link>
        <button
          className={styles.menuToggle}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <div
          className={`${styles.navLinks}${menuOpen ? ` ${styles.open}` : ""}`}
          id="primary-navigation"
        >
          {links.map(([label, href]) => (
            <Link
              className={styles.navLink}
              href={pathname === "/" ? href : `/${href}`}
              key={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            className={styles.navCta}
            href={pathname === "/" ? "#contact" : "/#contact"}
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
