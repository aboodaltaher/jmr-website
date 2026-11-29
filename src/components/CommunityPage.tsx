import Image from "next/image";
import { Fragment } from "react";
import { FaqJsonLd } from "@/components/FaqJsonLd";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MidPageCta } from "@/components/MidPageCta";
import { business } from "@/data/business";
import { getProjectBySlug } from "@/data/projects";
import { PHONE, PHONE_DISPLAY } from "@/lib/company";
import { whatsappUrl } from "@/lib/contact";
import type { Community } from "@/data/communities";
import { AREA_JOBS } from "@/data/area-jobs";
import { RecentJob } from "@/components/RecentJob";
import { MARKER_SPLIT, scrubDraft, resolveDraft } from "@/lib/draft";

/** Renders text, highlighting any "[TO CONFIRM: …]" marker (local/preview). Stripped in production. */
function Text({ children }: { children: string }) {
  return (
    <>
      {resolveDraft(children).split(MARKER_SPLIT).map((part, i) =>
        part.startsWith("[TO CONFIRM") ? (
          <mark key={i} className="rounded bg-amber-200 px-1 font-semibold text-amber-950">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function CommunityPage({ community: raw }: { community: Community }) {
  const c = scrubDraft(raw);
  const path = `/ac-maintenance/${c.slug}`;
  const url = `${business.url}${path}`;
  const wa = whatsappUrl(path);
  const projects = c.projectSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p) => p && !p.draft);

  const jobName = c.job?.name ?? "AC maintenance";
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${jobName[0].toUpperCase()}${jobName.slice(1)} in ${c.name}`,
    serviceType: jobName,
    description: c.metaDescription,
    url,
    areaServed: {
      "@type": "Place",
      name: `${c.name}, Dubai`,
      containedInPlace: { "@type": "City", name: "Dubai" },
    },
    // One LocalBusiness per page: the site-wide block in SiteSchema (@id #business) is referenced here.
    provider: { "@id": `${business.url}/#business` },
  };


  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <FaqJsonLd items={c.faqs} />

      {/* Header */}
      <section className="bg-bg-soft py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Breadcrumbs
            className="mb-6"
            items={[
              { name: "Areas", href: "/areas" },
              { name: c.name, href: path },
            ]}
          />
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {jobName} · {c.name}
          </p>
          <h1 className="mt-3 max-w-4xl font-heading text-4xl font-bold md:text-6xl">{c.h1}</h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-text-muted">
            {c.intro.map((p, i) => (
              <p key={i}><Text>{p}</Text></p>
            ))}
          </div>
          {c.photos && c.photos.length > 0 && (
            <div className="mt-8 flex flex-wrap items-start gap-4">
              {c.photos.map((ph) => (
                <figure key={ph.src} className="max-w-md">
                  {ph.src.startsWith("/") ? (
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      width={ph.width ?? 1200}
                      height={ph.height ?? 900}
                      sizes="(min-width: 768px) 448px, 100vw"
                      className="h-auto w-full rounded-xl border border-border"
                    />
                  ) : (
                    <div className="rounded-xl border border-dashed border-border bg-white px-6 py-12 text-center text-text-muted">
                      <Text>{ph.src}</Text>
                    </div>
                  )}
                  {ph.caption && (
                    <figcaption className="mt-2 text-sm text-text-muted"><Text>{ph.caption}</Text></figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-7 py-4 font-semibold text-[#062e14] transition-colors hover:bg-[#1fad52]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp about {c.name}
            </a>
            <Link
              href="/quote"
              className="rounded-md bg-primary px-7 py-4 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Get a quote
            </Link>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-text hover:text-primary"
              dir="ltr"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {/* Body sections */}
      {c.sections.map((s, i) => (
        <Fragment key={s.h2}>
        <section className={i % 2 === 0 ? "py-14 md:py-16" : "bg-bg-soft py-14 md:py-16"}>
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="font-heading text-3xl font-bold md:text-4xl">{s.h2}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-text-muted">
              {s.paragraphs.map((p, j) => (
                <p key={j}><Text>{p}</Text></p>
              ))}
              {s.bullets && (
                <ul className="list-disc space-y-2 pl-6">
                  {s.bullets.map((b) => (
                    <li key={b}><Text>{b}</Text></li>
                  ))}
                </ul>
              )}
              {s.link && (
                <p>
                  <Link href={s.link.href} className="font-semibold text-primary hover:underline">
                    {s.link.label} &rarr;
                  </Link>
                </p>
              )}
            </div>
          </div>
        </section>
        {/* Mid-page lead block, directly after the first body (checklist) section */}
        {i === 0 && <MidPageCta service={`${jobName} in ${c.name}`} path={path} />}
        </Fragment>
      ))}

      {/* Recent job in this area: renders only when real data is filled in (src/data/area-jobs.ts) */}
      <RecentJob job={AREA_JOBS[c.slug]} areaName={c.name} />

      {/* Services that fit — contextual internal links */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Related services</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ...(c.job ? c.job.links : []),
              { href: "/ac-maintenance-dubai", label: "AC maintenance in Dubai" },
              { href: "/ac-amc-dubai", label: "AC maintenance contract in Dubai" },
              { href: "/ac-repair-dubai", label: "AC repair in Dubai" },
              { href: "/ac-duct-cleaning-dubai", label: "AC duct cleaning in Dubai" },
            ]
              .filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i)
              .map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold text-primary hover:underline">
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-text-muted">
            See all{" "}
            <Link href="/areas" className="font-semibold text-primary hover:underline">
              areas we cover
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Case studies in the area */}
      <section className="bg-bg-soft py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">{c.projectsHeading}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-text-muted"><Text>{c.projectsIntro}</Text></p>
          {projects.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) =>
                p ? (
                  <Link
                    key={p.slug}
                    href={`/projects/${p.slug}`}
                    className="group rounded-lg border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">{p.category}</p>
                    <h3 className="mt-2 font-heading text-lg font-semibold group-hover:text-primary">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{p.systemSummary}</p>
                    <span className="mt-4 inline-block text-sm font-medium text-primary">View case study &rarr;</span>
                  </Link>
                ) : null,
              )}
            </div>
          )}
          {projects.length === 0 && (
            <p className="mt-6">
              <Link href="/projects" className="font-semibold text-primary hover:underline">
                See all our projects →
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">{c.name} {jobName}: common questions</h2>
          <div className="mt-8 space-y-6">
            {c.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-heading text-lg font-semibold">{f.q}</h3>
                <p className="mt-2 leading-relaxed text-text-muted"><Text>{f.a}</Text></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-primary py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {c.job ? `Get a quote for ${jobName} in ${c.name}` : `Book AC maintenance in ${c.name}`}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/90">
            Tell us the number of units and the property. We reply on call and WhatsApp, {business.hours.short}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-4 font-semibold text-primary transition-colors hover:bg-white/90"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
            </a>
            <Link
              href="/quote"
              className="rounded-md border border-white/60 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
