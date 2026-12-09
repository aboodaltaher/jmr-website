import { buildMetadata } from "@/lib/metadata";
import { PROJECTS_DELIVERED } from "@/lib/company";
import { getProjectBySlug } from "@/data/projects";
import {
  PenLine,
  Package,
  Wrench,
  Settings,
  ClipboardCheck,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { isPublished } from "@/data/new-pages";
import { ServiceDetailLayout } from "@/components/ServiceDetailLayout";

// Arabic translation of /services/vrf-vrv-systems. TODO(owner): native Arabic
// review (see ARABIC_REVIEW.md). No new claims added.
export const metadata = buildMetadata({
  title: "تركيب وصيانة أنظمة VRF وVRV في دبي | AGEC",
  description:
    "تصميم وتركيب وتشغيل تجريبي لأنظمة VRF وVRV في دبي — تحكّم مناخي متعدد المناطق للفلل والمكاتب والمباني التجارية. اطلب عرض سعر.",
  path: "/ar/services/vrf-vrv-systems",
  locale: "ar_AE",
});

export default function ArabicVrfVrvSystems() {
  return (
    <ServiceDetailLayout
      lang="ar"
      slug="ar/services/vrf-vrv-systems"
      title="أنظمة VRF / VRV"
      heroImage="/projects/daikin-vrv-x-business-bay-dubai-rooftop-installation.jpg"
      heroImageAlt="تركيب نظام Daikin VRV-X على سطح مبنى في الخليج التجاري بدبي من AGEC"
      intro="تحكّم مناخي متعدد المناطق بتقنية تدفّق غاز التبريد المتغيّر — مصمَّم لأحمال التبريد القاسية في دبي."
      crossLink={
        isPublished("vrfMaintenance") ? (
          <>
            لديك نظام VRF قائم يحتاج إلى صيانة أو إصلاح؟ اطّلع على{" "}
            <Link href="/vrf-maintenance-dubai" className="font-semibold text-primary hover:underline">
              صيانة أنظمة VRF
            </Link>{" "}
            (بالإنجليزية) ←
          </>
        ) : undefined
      }
      overview={
        <>
          <p>
            أنظمة تدفّق غاز التبريد المتغيّر (VRF)، وتُعرف أيضاً بحجم غاز التبريد
            المتغيّر (VRV)، هي أحدث أسلوب لتكييف المباني متعددة المناطق. وعلى عكس
            الأنظمة التقليدية التي تعمل بسعة ثابتة، تضبط تقنية VRF سرعة الضاغط
            وتدفّق غاز التبريد بما يطابق الحمل التبريدي الفعلي في عدة مناطق داخلية
            في الوقت نفسه.
          </p>
          <p>
            في مناخ دبي، حيث تتفاوت أحمال التبريد بشكل كبير بين المناطق المحيطية
            والداخلية، تحقّق أنظمة VRF مكاسب ملموسة في الكفاءة. تعمل كل وحدة داخلية
            باستقلالية، فيمكن لقاعة اجتماعات وغرفة خوادم ومكتب مفتوح أن تحتفظ كلٌّ
            منها بدرجة حرارة مختلفة من وحدة خارجية واحدة.
          </p>
          <p>
            تصمّم AGEC أنظمة VRF من كبرى الشركات المصنّعة، ومنها Daikin وMitsubishi
            Electric وCarrier، وتركّبها. ونتولّى النطاق الهندسي كاملاً: مسار مواسير
            غاز التبريد، وتحديد أحجام وحدات التفريع، وبرمجة نظام التحكّم، والتشغيل
            التجريبي النهائي مع التحقق من السعة. وفي تطبيقات استرداد الحرارة نحدّد
            أنظمة VRF ثلاثية المواسير التي تبرّد منطقة وتدفّئ أخرى في الوقت نفسه —
            وهو أمر شائع في المباني متعددة الاستخدامات أو التي تختلف فيها واجهات
            الشمال والجنوب.
          </p>
        </>
      }
      whenYouNeedIt={[
        "المباني المكتبية متعددة الطوابق التي تحتاج إلى تحكّم مستقل بكل منطقة",
        "الفلل الفاخرة ذات المساحات المعيشية وغرف النوم المتعددة بدرجات حرارة مختلفة",
        "المساحات التجارية التي يتفاوت فيها الإشغال والتعرّض للشمس خلال اليوم",
        "الفنادق والشقق الفندقية التي تتطلب تحكّماً فردياً بحرارة كل غرفة",
        "مشاريع التجديد التي لا تتوفر فيها مساحة كافية لمجاري الهواء",
        "المباني متعددة الاستخدامات التي تحتاج إلى تبريد وتدفئة في وقت واحد",
      ]}
      whatWeDo={[
        {
          icon: PenLine,
          name: "التصميم والهندسة",
          description:
            "مسار مواسير غاز التبريد، وتحديد أحجام وحدات التفريع، وحسابات السعة لذروة أحمال التبريد في دبي، مع وثائق تصميم كاملة لاعتماد الاستشاري.",
        },
        {
          icon: Package,
          name: "اختيار المعدّات",
          description:
            "اختيار محايد للعلامة التجارية من Daikin وMitsubishi Electric وCarrier وغيرها من الشركات من الدرجة الأولى، وفق متطلبات المشروع والميزانية.",
        },
        {
          icon: Wrench,
          name: "التركيب والمواسير",
          description:
            "مواسير نحاسية بلحام النحاس مع تطهير بالنيتروجين، واختبارات تفريغ ثابتة، وكشف إلكتروني عن التسرّب، وشحن غاز التبريد وفق مواصفات الشركة المصنّعة.",
        },
        {
          icon: Settings,
          name: "أنظمة التحكّم والتكامل",
          description:
            "وحدات تحكّم بالمناطق، وأنظمة إدارة مركزية، وتكامل مع نظام إدارة المباني (BMS)، وجدولة التشغيل، وإعداد المراقبة عن بُعد.",
        },
        {
          icon: ClipboardCheck,
          name: "التشغيل التجريبي والتسليم",
          description:
            "اختبار كامل لسعة كل منطقة، والتحقق من شحنة غاز التبريد، وموازنة الهواء، ووثائق تسليم شاملة.",
        },
        {
          icon: Shield,
          name: "الضمان والدعم",
          description:
            "ضمانات مدعومة من الشركة المصنّعة مع AGEC شريكاً مسجَّلاً للتركيب. وعقود الصيانة السنوية متاحة من اليوم الأول.",
        },
      ]}
      whyAgec={[
        `مهندسون ذوو خبرة في أنظمة VRF/VRV من Daikin وMitsubishi Electric وCarrier — بما في ذلك نظام VRF بسعة ${getProjectBySlug("basil-mall-ajman")?.facts.capacity ?? "224 TR"} في باسل مول بعجمان`,
        `${PROJECTS_DELIVERED} مشروع تكييف أُنجز في دبي والشارقة وعجمان وأبوظبي`,
        "ممارسات تركيب وتشغيل تجريبي متوافقة مع ASHRAE 111 وSMACNA",
        "مواسير غاز تبريد منفَّذة بإتقان: لحام بتطهير النيتروجين، واختبارات تفريغ ثابتة، وكشف إلكتروني عن التسرّب في كل وصلة",
      ]}
    />
  );
}
