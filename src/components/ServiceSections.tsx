// Small presentational sections shared by the service pages (EN and AR). Copy is passed in by each page,
// so every fact stays next to the page that states it.

const h2Class = "font-heading text-3xl font-bold md:text-4xl";

export function ProcessSteps({
  id,
  heading,
  intro,
  steps,
  note,
  soft,
}: {
  id?: string;
  heading: string;
  intro?: React.ReactNode;
  steps: { name: string; detail: string; duration?: string }[];
  note?: React.ReactNode;
  soft?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-20 ${soft ? "bg-bg-soft" : ""}`}>
      <div className="mx-auto max-w-7xl px-6">
        <h2 className={h2Class}>{heading}</h2>
        {intro && <p className="mt-6 max-w-3xl leading-relaxed text-text-muted">{intro}</p>}
        <ol className="mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.name} className="flex gap-4 rounded-xl border border-border bg-bg p-5">
              <span className="font-heading text-2xl font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-muted">{s.detail}</p>
                {s.duration && <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-text-muted">{s.duration}</p>}
              </div>
            </li>
          ))}
        </ol>
        {note && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-muted">{note}</p>}
      </div>
    </section>
  );
}

export function Checklist({
  id,
  heading,
  intro,
  items,
  note,
  soft,
}: {
  id?: string;
  heading: string;
  intro?: React.ReactNode;
  items: React.ReactNode[];
  note?: React.ReactNode;
  soft?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-20 ${soft ? "bg-bg-soft" : ""}`}>
      <div className="mx-auto max-w-7xl px-6">
        <h2 className={h2Class}>{heading}</h2>
        {intro && <p className="mt-6 max-w-3xl leading-relaxed text-text-muted">{intro}</p>}
        <ul className="mt-6 max-w-3xl space-y-3">
          {items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-text-muted">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {note && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-muted">{note}</p>}
      </div>
    </section>
  );
}
