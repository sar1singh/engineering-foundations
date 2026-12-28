"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  primaryCta,
  primaryNavigation,
  utilityNavigation,
} from "@/lib/navigation";

const MOBILE_MEDIA_QUERY = "(max-width: 900px)";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pendingMainFocusRef = useRef(false);
  const lastPathnameRef = useRef(pathname);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    if (!menu) return;
    const first = menu.querySelector<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    const frame = requestAnimationFrame(() => first?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    const brand = document.querySelector<HTMLElement>(".brand");
    const skipLink = document.querySelector<HTMLAnchorElement>("a.skip-link");
    const primaryNav = document.querySelector<HTMLElement>(".site-nav");
    const cta = document.querySelector<HTMLElement>(".nav-cta");
    const inerted = [main, footer, brand, skipLink, primaryNav, cta].filter(
      (el): el is HTMLElement => el !== null,
    );
    inerted.forEach((el) => el.setAttribute("inert", ""));
    return () => inerted.forEach((el) => el.removeAttribute("inert"));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const menu = menuRef.current;
      if (!menu) return;
      const items = [
        toggleRef.current,
        ...Array.from(
          menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        ),
      ].filter((el): el is HTMLElement => el !== null);
      if (items.length === 0) return;
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (index === -1) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
        return;
      }
      if (event.shiftKey && index === 0) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (!event.shiftKey && index === items.length - 1) {
        event.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;
    if (!open) return;
    pendingMainFocusRef.current = true;
    setOpen(false);
  }, [pathname, open]);

  useEffect(() => {
    if (open) return;
    if (!pendingMainFocusRef.current) return;
    pendingMainFocusRef.current = false;
    document.getElementById("main")?.focus();
  }, [pathname, open]);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_MEDIA_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
        return;
      }
      const active = document.activeElement;
      if (!open && active !== toggleRef.current) return;
      setOpen(false);
      requestAnimationFrame(() => {
        const target =
          document.querySelector<HTMLElement>(".site-nav a") ??
          document.querySelector<HTMLElement>(".brand");
        target?.focus();
      });
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="brand" href="/">
          SarwanLabs
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {primaryNavigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="nav-cta" href={primaryCta.href}>
            {primaryCta.label}
          </Link>
          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true">{open ? "×" : "≡"}</span>
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id="mobile-nav"
        className={open ? "mobile-nav is-open" : "mobile-nav"}
      >
        <nav aria-label="Mobile">
          {primaryNavigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          {utilityNavigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="btn" href={primaryCta.href}>
          {primaryCta.label}
        </Link>
      </div>
    </header>
  );
}
