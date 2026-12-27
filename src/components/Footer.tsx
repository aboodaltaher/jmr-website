import Link from "next/link";
import { MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CallOrWhatsApp } from "@/components/CallOrWhatsApp";
import { business } from "@/data/business";
import { publishedCommunities, communityPath } from "@/data/community-index";
import {
  COMPANY_NAME,
  PHONE_DISPLAY,
  EMAIL,
  ADDRESS_FULL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  LINKEDIN_URL,
  MAPS_URL,
} from "@/lib/company";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M7 10v7M7 7v.01M11 17v-7M11 13.5c0-2 1.2-3.5 3-3.5s3 1.2 3 3.5V17" />
    </svg>
  );
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/services/hvac-installation-dubai", label: "HVAC Installation" },
  { href: "/services/vrf-vrv-systems", label: "VRF Installation" },
  { href: "/services/hvac-design", label: "HVAC Design" },
  { href: "/ac-installation-dubai", label: "AC Installation" },
  { href: "/ac-maintenance-dubai", label: "AC Maintenance" },
  { href: "/ac-repair-dubai", label: "AC Repair" },
  { href: "/ac-duct-cleaning-dubai", label: "AC Duct Cleaning" },
  { href: "/ac-amc-dubai", label: "AC AMC" },
  { href: "/services/chiller-maintenance-dubai", label: "Chiller Maintenance" },
  { href: "/services/tab-testing-adjusting-balancing-dubai", label: "Testing, Commissioning & Balancing" },
  { href: "/smart-thermostat-installation-dubai", label: "Smart Thermostats" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Link prefetch={false} href="/">
              <Logo />
            </Link>
            <p className="mt-2 text-sm text-text-muted">
              {COMPANY_NAME}
            </p>
            <div className="mt-4 space-y-1 text-sm text-text-muted">
              <p>{PHONE_DISPLAY}</p>
              <p><a href={`mailto:${EMAIL}`} className="hover:text-text">{EMAIL}</a></p>
              <p><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-text">{ADDRESS_FULL}</a></p>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              {business.hours.label} · {PHONE_DISPLAY}
            </p>
            <p className="mt-1 text-xs text-text-muted">{business.licence.label}</p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors"
              >
                <InstagramIcon className="h-5 w-5" />
                <span className="sr-only">AGEC on Instagram</span>
              </a>
              {LINKEDIN_URL && (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  <LinkedInIcon className="h-5 w-5" />
                  <span className="sr-only">AGEC on LinkedIn</span>
                </a>
              )}
              {YOUTUBE_URL && (
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-primary transition-colors"
                >
                  <YouTubeIcon className="h-5 w-5" />
                  <span className="sr-only">AGEC on YouTube</span>
                </a>
              )}
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors"
              >
                <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only">View AGEC on Google Maps</span>
              </a>
            </div>
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link prefetch={false}
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[32px] items-center text-sm text-text-muted hover:text-text transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {publishedCommunities().length > 0 && (
            <nav aria-label="Areas we serve" className="flex flex-col gap-1">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-text">Areas we serve</p>
              {[
                { href: "/hvac-contractor-sharjah", label: "HVAC contractor Sharjah" },
                { href: "/hvac-contractor-ajman", label: "HVAC contractor Ajman" },
                { href: "/hvac-contractor-abu-dhabi", label: "HVAC contractor Abu Dhabi" },
              ].map((e) => (
                <Link prefetch={false}
                  key={e.href}
                  href={e.href}
                  className="inline-flex min-h-[32px] items-center text-sm text-text-muted hover:text-text transition-colors"
                >
                  {e.label}
                </Link>
              ))}
              {publishedCommunities().map((a) => (
                <Link prefetch={false}
                  key={a.slug}
                  href={communityPath(a.slug)}
                  className="inline-flex min-h-[32px] items-center text-sm text-text-muted hover:text-text transition-colors"
                >
                  AC maintenance {a.name}
                </Link>
              ))}
              <Link prefetch={false}
                href="/areas"
                className="inline-flex min-h-[32px] items-center text-sm font-semibold text-text-muted hover:text-text transition-colors"
              >
                All areas
              </Link>
            </nav>
          )}
          <div className="flex flex-col gap-3">
            <Link prefetch={false}
              href="/quote"
              className="rounded-md bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-primary-dark transition-colors"
            >
              Get a quote
            </Link>
            <CallOrWhatsApp
              menuVertical="up"
              triggerClassName="inline-flex w-full items-center justify-center gap-2 rounded-md border border-text-muted/30 bg-white px-5 py-2.5 text-sm font-medium text-text hover:border-primary hover:text-primary transition-colors"
            />
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center gap-2 border-t border-border pt-6 text-center text-xs text-text-muted">
          <div className="flex items-center gap-3">
            <Link prefetch={false} href="/privacy-policy" className="hover:text-text transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link prefetch={false} href="/terms" className="hover:text-text transition-colors">
              Terms of Use
            </Link>
          </div>
          <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
