import Link from "next/link";

// Facts only from the commercial AMC PPM table on /ac-amc-dubai ("AHUs and FAHUs": monthly;
// filters, belts, bearings, coils, dampers and drain). Arabic wording matches /ar/ac-amc-dubai.
const COPY = {
  en: {
    h2: "FAHU maintenance in Dubai",
    before: "FAHU maintenance is part of our ",
    link: { href: "/ac-amc-dubai#commercial-amc", label: "commercial building AMC" },
    after: ": fresh air handling units get a monthly planned preventive maintenance visit. Each visit covers:",
    tasks: ["Filters", "Belts", "Bearings", "Coils", "Dampers", "Drain"],
  },
  ar: {
    h2: "صيانة وحدات الهواء الطازج (FAHU) في دبي",
    before: "صيانة وحدات الهواء الطازج (FAHU) جزء من ",
    link: { href: "/ar/ac-amc-dubai#commercial-amc", label: "عقد الصيانة للمباني والمنشآت التجارية" },
    after: ": تحصل الوحدات على زيارة صيانة وقائية مخطّطة شهرياً، تشمل كل زيارة:",
    tasks: ["الفلاتر", "السيور", "المحامل", "الملفات", "الدامبرات", "التصريف"],
  },
};

export function FahuMaintenanceSection({ lang = "en" }: { lang?: "en" | "ar" }) {
  const c = COPY[lang];
  return (
    <section id="fahu-maintenance" className="scroll-mt-24 bg-bg-soft py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">{c.h2}</h2>
        <p className="mt-6 max-w-3xl leading-relaxed text-text-muted">
          {c.before}
          <Link href={c.link.href} className="font-semibold text-primary hover:underline">
            {c.link.label}
          </Link>
          {c.after}
        </p>
        <ul className="mt-6 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          {c.tasks.map((t) => (
            <li key={t} className="flex items-center gap-3 rounded-xl border border-border bg-bg p-4 text-text">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
