import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { BreadcrumbBand } from "@/components/Breadcrumbs";
import { PHONE, PHONE_DISPLAY, whatsappUrl } from "@/lib/contact";
import { maintenanceRows as m, repairRows, prices, vrfAmc, money, type PriceRow } from "@/data/prices";

const ROUTE = "/ar/ac-service-prices-dubai";
const H1 = "أسعار صيانة وتصليح المكيفات في دبي";

// hreflang (English twin: /blog/ac-service-prices-dubai) comes from LOCALE_PAIRS in src/lib/nav.ts.
export const metadata = buildMetadata({
  title: `${H1} | AGEC`,
  description:
    "قائمة أسعار AGEC في دبي دون الضريبة: صيانة وتصليح المكيفات، تنظيف الدكت، العقود السنوية والتركيب، وكيف تقارن بين عروض الأسعار.",
  path: ROUTE,
  locale: "ar_AE",
});

/** "3,800" from a confirmed row in src/data/prices.ts. */
const aed = (r: Pick<PriceRow, "from">) => money(r.from as number);
const [split, , ducted, vrf, replacement] = prices.installation;
const amcFrom = Math.min(...prices.amcPlans.map((p) => p.from));
const duct = prices.ductCleaning[0];

const rows: { label: string; price: string; href?: string }[] = [
  { label: "صيانة سبليت، وحدة واحدة، زيارة شقة", price: `${m.apartment1.from} درهم`, href: "/ar/ac-maintenance-dubai" },
  { label: "صيانة سبليت، وحدتان، زيارة شقة", price: `${m.apartment2.from} درهم` },
  { label: "صيانة لمرة واحدة، 3 وحدات أو أكثر", price: `من ${m.oneOff.from} درهم للزيارة (حد أدنى)` },
  { label: "صيانة وحدة دكت (مخفية)", price: `${m.ducted.from} درهم للوحدة` },
  { label: "تعبئة غاز R410A أو R32", price: `من ${m.gas.from} إلى ${m.gas.to} درهم لكل وحدة سبليت` },
  { label: "الكشف وتشخيص العطل", price: `${repairRows.callout.from} درهم، تُخصم عند تنفيذ الإصلاح`, href: "/ar/ac-repair-dubai" },
  { label: "تنظيف الدكت", price: `${aed(duct)} درهم لكل جهاز`, href: "/ar/ac-duct-cleaning-dubai" },
  { label: "عقد صيانة سنوي، 2 أو 4 أو 6 زيارات", price: `${amcFrom} درهم لكل جهاز في كل زيارة`, href: "/ar/ac-amc-dubai" },
  { label: "صيانة VRF", price: `من ${vrfAmc.from} درهم لكل وحدة داخلية في كل زيارة` },
  { label: "سبليت أو كاسيت، توريد وتركيب", price: `${aed(split)} درهم للطن`, href: "/ar/ac-installation-dubai" },
  { label: "سبليت دكت، توريد وتركيب", price: `من ${aed(ducted)} درهم للطن` },
  { label: "VRF للمنازل، توريد وتركيب", price: `من ${aed(vrf)} درهم للطن` },
  { label: "استبدال وحدة قديمة، والوحدة الجديدة مشمولة", price: `من ${aed(replacement)} درهم للوحدة` },
];

const compare = [
  "تأكد أن العرضين يحسبان عدد الأجهزة نفسه.",
  "اسأل إن كانت الضريبة مشمولة.",
  "اسأل عمّا لا تشمله الخدمة، مثل الغاز وقطع الغيار وتنظيف الدكت.",
  "اسأل إن كانت رسوم الكشف تُخصم من فاتورة الإصلاح.",
  "اطلب تقريراً مكتوباً بعد الزيارة.",
];

export default function ArabicAcServicePrices() {
  const wa = whatsappUrl(ROUTE);

  return (
    <>
      <BreadcrumbBand
        lang="ar"
        items={[
          { name: "الخدمات", href: "/ar/services" },
          { name: H1, href: ROUTE },
        ]}
      />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="font-heading text-4xl font-bold leading-[1.2] md:text-5xl">{H1}</h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted">
            صيانة مكيف سبليت واحد في دبي تكلّف {m.apartment1.from} درهم مع AGEC، والكشف على العطل{" "}
            {repairRows.callout.from} درهم، وتنظيف الدكت {aed(duct)} درهم لكل جهاز. هذه أسعارنا في ديسمبر 2026، ولا تشمل
            ضريبة القيمة المضافة 5%.
          </p>
          <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label={H1}>
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">{H1}</caption>
              <thead className="bg-primary text-white">
                <tr>
                  <th scope="col" className="border border-border px-4 py-3 text-start font-semibold">الخدمة</th>
                  <th scope="col" className="border border-border px-4 py-3 text-start font-semibold">السعر دون الضريبة</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="border border-border px-4 py-3 text-start font-semibold">
                      {r.href ? <Link href={r.href} className="text-primary hover:underline">{r.label}</Link> : r.label}
                    </th>
                    <td className="border border-border px-4 py-3">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-bg-soft py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">كيف تقارن بين عرضَي سعر</h2>
          <ol className="mt-6 list-decimal space-y-3 ps-6 leading-relaxed text-text-muted">
            {compare.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-primary py-12 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-6">
          <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-md bg-white px-8 py-4 font-semibold text-primary hover:bg-white/90 transition-colors">
            <Phone className="h-4 w-4" /> <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-8 py-4 font-semibold text-[#062e14] hover:bg-[#1fad52] transition-colors">
            <MessageCircle className="h-4 w-4" /> واتساب
          </a>
        </div>
      </section>
    </>
  );
}
