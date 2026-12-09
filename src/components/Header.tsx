"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CallOrWhatsApp } from "@/components/CallOrWhatsApp";
import {
  mainLinks,
  maintenanceLinks,
  tailLinks,
  areasLink,
  arEquivalentOf,
} from "@/lib/nav";
import { ServicesMegaMenu } from "@/components/ServicesMegaMenu";
import { ServicesMobileAccordion } from "@/components/ServicesMobileAccordion";

// (nav config lives in @/lib/nav so desktop + mobile share one source)

export function Header() {
  const pathname = usePathname();
  const arHref = arEquivalentOf(pathname);
  const [open, setOpen] = useState(false);
  const [maintenanceOpen, setMaintenanceOpen] = useState(false);

  const closeAll = () => {
    setOpen(false);
    setMaintenanceOpen(false);
  };

  const linkClass =
    "text-sm font-medium text-text-muted hover:text-text transition-colors";

  return (
    <header className="relative border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link prefetch={false} href="/" onClick={closeAll}>
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 lg:flex">
          {mainLinks.map((link) => (
            <Link prefetch={false} key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}

          {/* Services: accessible mega-menu (panel is always SSR-rendered for SEO) */}
          <ServicesMegaMenu lang="en" />

          {/* Maintenance: dedicated dropdown (audit task 9) */}
          <div
            className="relative"
            onMouseEnter={() => setMaintenanceOpen(true)}
            onMouseLeave={() => setMaintenanceOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMaintenanceOpen(false);
            }}
          >
            <span className="flex items-center gap-0.5">
              <Link prefetch={false} href="/ac-maintenance-dubai" className={linkClass} onClick={closeAll}>
                Maintenance
              </Link>
              <button
                type="button"
                aria-label={maintenanceOpen ? "Close maintenance menu" : "Open maintenance menu"}
                aria-haspopup="menu"
                aria-expanded={maintenanceOpen}
                aria-controls="maintenance-menu"
                onClick={() => setMaintenanceOpen((v) => !v)}
                className="flex items-center justify-center p-1 text-text-muted hover:text-text"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${maintenanceOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </span>
            {maintenanceOpen && (
              <ul
                id="maintenance-menu"
                role="menu"
                aria-label="Maintenance"
                className="absolute left-0 top-full z-50 mt-1 min-w-[240px] rounded-md border border-border bg-white py-2 shadow-lg"
              >
                {maintenanceLinks.map((link) => (
                  <li role="none" key={link.href}>
                    <Link prefetch={false}
                      role="menuitem"
                      href={link.href}
                      onClick={closeAll}
                      className="block px-4 py-2 text-sm font-medium text-text-muted hover:bg-bg-soft hover:text-text focus:bg-bg-soft focus:outline-none transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {tailLinks.map((link) => (
            <Link prefetch={false} key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </Link>
          ))}

          <Link prefetch={false} href={arHref} lang="ar" className={`${linkClass} font-semibold`}>
            العربية
          </Link>

          <CallOrWhatsApp
            menuAlign="right"
            triggerClassName={`flex items-center gap-1.5 ${linkClass}`}
          />

          <Link prefetch={false}
            href="/quote"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
          >
            Get a quote
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="-mr-2 flex items-center justify-center p-2 text-text lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav className="border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {mainLinks.map((link) => (
              <Link prefetch={false}
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className="py-2.5 text-base font-medium text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-border pt-1" />
            <ServicesMobileAccordion lang="en" onNavigate={closeAll} />

            <Link prefetch={false}
              href="/ac-maintenance-dubai"
              onClick={closeAll}
              className="mt-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-widest text-primary"
            >
              Maintenance
            </Link>
            {maintenanceLinks.map((link) => (
              <Link prefetch={false}
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className="py-2.5 pl-3 text-base font-medium text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-border pt-2" />
            {[areasLink, ...tailLinks].map((link) => (
              <Link prefetch={false}
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className="py-2.5 text-base font-medium text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <Link prefetch={false}
              href={arHref}
              lang="ar"
              onClick={closeAll}
              className="py-2.5 text-base font-semibold text-primary hover:underline"
            >
              العربية
            </Link>

            <div className="mt-3 flex flex-col gap-3">
              <CallOrWhatsApp
                triggerClassName="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-text"
              />
              <Link prefetch={false}
                href="/quote"
                onClick={closeAll}
                className="rounded-md bg-primary px-5 py-3 text-center text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                Get a quote
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
